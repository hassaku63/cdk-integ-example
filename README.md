# Example of CDK Integ Test

CDK 内部でも利用されている `@aws-cdk/integ-tests-alpha` を使った統合テストの仕組みを試してみるプロジェクト。

## How to run test

以下のコマンドを実行する。エントリポイントが異なるのみで、通常の CDK プロジェクトのデプロイと同じようにデプロイされる。

```bash
$ npm run cdk -- deploy -a 'npx ts-node test/integ/integ.test.ts' --all -y
```

ここではデフォルトプロファイルを使用し、ap-northeast-1 リージョンを使用している。

実行結果の一例。

```plain
> cdk-integ-example@0.1.0 cdk
> cdk "deploy" "-a" "npx ts-node test/integ/integ.test.ts" "--all" "-y"

Bundling asset CdkIntegExampleStack/TaskAFunction/Code/Stage...

  cdk.out/bundling-temp-e4c833f1527f5f09b6722359dbeef338bdf3c221328c555eabaf28af50c0fe6f-building/index.js  2.5kb

⚡ Done in 21ms
[Warning at /CdkIntegExampleStack/TaskAFunction/ServiceRole] Failed to add construct metadata for node [ServiceRole]. Reason: ValidationError: The result of fromAwsManagedPolicyName can not be used in this API [ack: @aws-cdk/core:addConstructMetadataFailed]
[Warning at /CdkIntegExampleStack/TaskB1Function/ServiceRole] Failed to add construct metadata for node [ServiceRole]. Reason: ValidationError: The result of fromAwsManagedPolicyName can not be used in this API [ack: @aws-cdk/core:addConstructMetadataFailed]
[Warning at /CdkIntegExampleStack/TaskB2Function/ServiceRole] Failed to add construct metadata for node [ServiceRole]. Reason: ValidationError: The result of fromAwsManagedPolicyName can not be used in this API [ack: @aws-cdk/core:addConstructMetadataFailed]
[Warning at /CdkIntegExampleStack/TaskCFunction/ServiceRole] Failed to add construct metadata for node [ServiceRole]. Reason: ValidationError: The result of fromAwsManagedPolicyName can not be used in this API [ack: @aws-cdk/core:addConstructMetadataFailed]

✨  Synthesis time: 4.83s

CdkIntegExampleStack
CdkIntegExampleTestDefaultTestDeployAssertD2E301B9: start: Building CdkIntegExampleTestDefaultTestDeployAssertD2E301B9 Template
CdkIntegExampleTestDefaultTestDeployAssertD2E301B9: success: Built CdkIntegExampleTestDefaultTestDeployAssertD2E301B9 Template
Stack CdkIntegExampleStack
IAM Statement Changes
┌───┬───────────────────────────────────┬────────┬───────────────────────┬──────────────────────────────┬───────────┐
│   │ Resource                          │ Effect │ Action                │ Principal                    │ Condition │
├───┼───────────────────────────────────┼────────┼───────────────────────┼──────────────────────────────┼───────────┤
│ + │ ${StateMachine/Role.Arn}          │ Allow  │ sts:AssumeRole        │ Service:states.amazonaws.com │           │
├───┼───────────────────────────────────┼────────┼───────────────────────┼──────────────────────────────┼───────────┤
│ + │ ${TaskAFunction.Arn}              │ Allow  │ lambda:InvokeFunction │ AWS:${StateMachine/Role}     │           │
│   │ ${TaskAFunction.Arn}:*            │        │                       │                              │           │
│   │ ${TaskB1Function.Arn}             │        │                       │                              │           │
│   │ ${TaskB1Function.Arn}:*           │        │                       │                              │           │
│   │ ${TaskB2Function.Arn}             │        │                       │                              │           │
│   │ ${TaskB2Function.Arn}:*           │        │                       │                              │           │
│   │ ${TaskCFunction.Arn}              │        │                       │                              │           │
│   │ ${TaskCFunction.Arn}:*            │        │                       │                              │           │
├───┼───────────────────────────────────┼────────┼───────────────────────┼──────────────────────────────┼───────────┤
│ + │ ${TaskAFunction/ServiceRole.Arn}  │ Allow  │ sts:AssumeRole        │ Service:lambda.amazonaws.com │           │
├───┼───────────────────────────────────┼────────┼───────────────────────┼──────────────────────────────┼───────────┤
│ + │ ${TaskB1Function/ServiceRole.Arn} │ Allow  │ sts:AssumeRole        │ Service:lambda.amazonaws.com │           │
├───┼───────────────────────────────────┼────────┼───────────────────────┼──────────────────────────────┼───────────┤
│ + │ ${TaskB2Function/ServiceRole.Arn} │ Allow  │ sts:AssumeRole        │ Service:lambda.amazonaws.com │           │
├───┼───────────────────────────────────┼────────┼───────────────────────┼──────────────────────────────┼───────────┤
│ + │ ${TaskCFunction/ServiceRole.Arn}  │ Allow  │ sts:AssumeRole        │ Service:lambda.amazonaws.com │           │
└───┴───────────────────────────────────┴────────┴───────────────────────┴──────────────────────────────┴───────────┘
IAM Policy Changes
┌───┬───────────────────────────────┬────────────────────────────────────────────────────────────────────────────────┐
│   │ Resource                      │ Managed Policy ARN                                                             │
├───┼───────────────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ + │ ${TaskAFunction/ServiceRole}  │ arn:${AWS::Partition}:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole │
├───┼───────────────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ + │ ${TaskB1Function/ServiceRole} │ arn:${AWS::Partition}:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole │
├───┼───────────────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ + │ ${TaskB2Function/ServiceRole} │ arn:${AWS::Partition}:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole │
├───┼───────────────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ + │ ${TaskCFunction/ServiceRole}  │ arn:${AWS::Partition}:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole │
└───┴───────────────────────────────┴────────────────────────────────────────────────────────────────────────────────┘
(NOTE: There may be security-related changes not in this list. See https://github.com/aws/aws-cdk/issues/1299)


"--require-approval" is enabled and stack includes security-sensitive updates: 'Do you wish to deploy these changes' (auto-confirmed)
CdkIntegExampleStack: deploying... [1/2]
CdkIntegExampleStack: creating CloudFormation changeset...

 ✅  CdkIntegExampleStack

✨  Deployment time: 57.43s

Outputs:
CdkIntegExampleStack.ExportsOutputRefStateMachine2E01A3A5BA46F753 = arn:aws:states:ap-northeast-1:<account-id>:stateMachine:GenerateInvoiceForDeal
Stack ARN:

 ✅  CdkIntegExampleTest/DefaultTest/DeployAssert

✨  Deployment time: 105.87s

Outputs:
CdkIntegExampleTestDefaultTestDeployAssertD2E301B9.AssertionResultsAwsApiCallStepFunctionsdescribeExecution02139b8ceee3ea337aa227c179c40168 = {"status":"success"}
Stack ARN:
arn:aws:cloudformation:ap-northeast-1:<account-id>:stack/CdkIntegExampleTestDefaultTestDeployAssertD2E301B9/92c3d800-d91e-11f0-91c4-0692f8d5c94f

✨  Total time: 110.71s
```
