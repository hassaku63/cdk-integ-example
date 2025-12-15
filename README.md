# Example of `@aws-cdk/integ-tests-alpha`

CDK 内部でも利用されている `@aws-cdk/integ-tests-alpha` を使った統合テストの仕組みを試してみるプロジェクト。

ここでは、テスト対象の Stack は複数の Lambda Function を含む1個のステートマシンを持つシンプルなものを想定している。

統合テストの内容は作成したステートマシンを実際に実行して、その実行完了を待って結果をアサーションするもの。

## About `@aws-cdk/integ-runner`

integ-tests-alpha の実用をもし検討するのであれば `@aws-cdk/integ-runner` の使用方法も確認するとよい。integ-runner は後述の Stack のクリーンアップや、プロファイル・リージョンを分割して並列実行する仕組みなど有した CLI ラッパーで、実質的なテストのライフサイクルの一部を担っている。`@aws-cdk/integ-tests-alpha` は単独ではテストスイートとなる Stack の構築をサポートする機能郡しか提供しないので、そのテストをどのようにデプロイし、実行し、クリーンアップするかは外部ツールに依存している。この役割を integ-runner CLI が担う。

リファレンスでも、`@aws-cdk/integ-tests-alpha` は `@aws-cdk/integ-runner` と組み合わせて使う想定で作られたことが明記されている。

> This library is meant to be used in combination with the [integ-runner](https://github.com/aws/aws-cdk-cli/tree/main/packages/@aws-cdk/integ-runner) CLI to enable users to write and execute integration tests for AWS CDK Constructs.
>
> ref: https://docs.aws.amazon.com/cdk/api/v2/docs/integ-tests-alpha-readme.html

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

テスト対象の Stack のほか、テストを実行する役目として `DeployAssert` と呼ばれる Stack も作成される。この Stack はテストが正常終了した場合、deploy コマンドの完了時点で自動削除される。

## Clean up

テストの成否に関わらず Stack は残存する。テストが成功した場合はテスト対象の Stack がそのまま残る。以下のコマンドで掃除する。

```bash
$ npm run cdk -- destroy -a 'npx ts-node test/integ/integ.test.ts' --all -y

> cdk-integ-example@0.1.0 cdk
> cdk "destroy" "-a" "npx ts-node test/integ/integ.test.ts" "--all" "-y"

Are you sure you want to delete: CdkIntegExampleTest/DefaultTest/DeployAssert, CdkIntegExampleStack (auto-confirmed)
CdkIntegExampleTest/DefaultTest/DeployAssert: destroying... [1/2]

 ✅  CdkIntegExampleTest/DefaultTest/DeployAssert: destroyed
CdkIntegExampleStack: destroying... [2/2]

 ✅  CdkIntegExampleStack: destroyed
 ```
