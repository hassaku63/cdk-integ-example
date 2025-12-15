import * as cdk from 'aws-cdk-lib';
import * as integ from '@aws-cdk/integ-tests-alpha';
import { CdkIntegExampleStack } from '../../lib/cdk-integ-example-stack';

const app = new cdk.App();
const targetStack = new CdkIntegExampleStack(app, 'CdkIntegExampleStack');

cdk.RemovalPolicies.of(app).destroy();

const integTest = new integ.IntegTest(app, 'CdkIntegExampleTest', {
  testCases: [targetStack],
});

const startExec = integTest.assertions.awsApiCall('StepFunctions', 'startExecution', {
  stateMachineArn: targetStack.stateMachine.stateMachineArn,
  name: 'case1',
  input: JSON.stringify({
    dealId: 'deal1',
  }),
});

const describeExec = integTest.assertions.awsApiCall('StepFunctions', 'describeExecution', {
  executionArn: startExec.getAttString('executionArn'),
});
describeExec.waitForAssertions();

describeExec.expect(integ.ExpectedResult.objectLike({
  status: 'SUCCEEDED',
}));
