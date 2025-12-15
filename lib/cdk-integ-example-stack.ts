import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as sfn from 'aws-cdk-lib/aws-stepfunctions';
import * as sfnTasks from 'aws-cdk-lib/aws-stepfunctions-tasks';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as lambdaNodeJs from 'aws-cdk-lib/aws-lambda-nodejs';


export class CdkIntegExampleStack extends cdk.Stack {
  readonly stateMachine: sfn.IStateMachine;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ==============================
    // Lambda Functions
    // ==============================
    const taskAFunction = new lambdaNodeJs.NodejsFunction(this, 'TaskAFunction', {
      entry: 'src/index.ts',
      handler: 'taskA',
      runtime: lambda.Runtime.NODEJS_22_X,
    });

    const taskB1Function = new lambdaNodeJs.NodejsFunction(this, 'TaskB1Function', {
      entry: 'src/index.ts',
      handler: 'taskB1',
      runtime: lambda.Runtime.NODEJS_22_X,
    });

    const taskB2Function = new lambdaNodeJs.NodejsFunction(this, 'TaskB2Function', {
      entry: 'src/index.ts',
      handler: 'taskB2',
      runtime: lambda.Runtime.NODEJS_22_X,
    });

    const taskCFunction = new lambdaNodeJs.NodejsFunction(this, 'TaskCFunction', {
      entry: 'src/index.ts',
      handler: 'taskC',
      runtime: lambda.Runtime.NODEJS_22_X,
    });

    // ==============================
    // State Machine Tasks
    // ==============================
    const taskA = new sfnTasks.LambdaInvoke(this, 'TaskA', {
      lambdaFunction: taskAFunction,
      payloadResponseOnly: true,
    });

    const taskB1 = new sfnTasks.LambdaInvoke(this, 'TaskB1', {
      lambdaFunction: taskB1Function,
      resultPath: '$.invoiceItems',
      payloadResponseOnly: true,
    });

    const taskB2 = new sfnTasks.LambdaInvoke(this, 'TaskB2', {
      lambdaFunction: taskB2Function,
      resultPath: '$.invoiceItems',
      payloadResponseOnly: true,
    });

    const taskC = new sfnTasks.LambdaInvoke(this, 'TaskC', {
      lambdaFunction: taskCFunction,
      payloadResponseOnly: true,
    });

    // ==============================
    // State Machine
    // ==============================
    const choiceKind = new sfn.Choice(this, 'Choice');
    const condKind1 = sfn.Condition.stringEquals('$.kind', 'KIND_1');
    const condKind2 = sfn.Condition.stringEquals('$.kind', 'KIND_2');
    const invalidDeal = new sfn.Fail(this, 'InvalidDeal', {
      error: 'InvalidDeal',
      cause: 'Invalid deal kind',
    });

    const generateInvoiceItems = choiceKind
      .when(condKind1, taskB1)
      .when(condKind2, taskB2)
      .otherwise(invalidDeal);

    taskB1.next(taskC);
    taskB2.next(taskC);

    const def = taskA.next(generateInvoiceItems);

    this.stateMachine = new sfn.StateMachine(this, 'StateMachine', {
      stateMachineName: 'GenerateInvoiceForDeal',
      definitionBody: sfn.DefinitionBody.fromChainable(def),
    });
  }
}
