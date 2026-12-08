# main 分支完整分发验证报告

## 验证范围

- 验证日期：2026-10-01（UTC+8）
- 平台版本：`79e59aa`
- 源码分支：`main`
- 项目与环境：5 个项目、19 个组合
- 分发选项：开启 DUFS 上传、开启钉钉通知
- 平台启动进程：PID `11900`

## 最终结果

- 成功：14 项
- 构建失败：1 项
- 平台拒绝：4 项
- 14 个成功项均满足：安装包产物存在、Jenkins 日志包含 `Verified DUFS upload`、Jenkins 日志包含 `DingTalk notification accepted`。
- 首轮有 6 项因 Jenkins 节点连接 GitHub 时 TLS 握手中断而失败；定向重试后其中 5 项成功，剩余 TOA POS debug 进入真实构建后暴露确定性脚本问题。

| 项目 | 环境 | 最终结果 | Jenkins | DUFS 与钉钉 |
|---|---|---|---:|---|
| TOA POS · Windows | test-prod | 成功 | #44 | 均通过 |
| TOA POS · Windows | pre-prod | 成功 | #45 | 均通过 |
| TOA POS · Windows | release | 成功（重试） | #49 | 均通过 |
| TOA POS · Windows | debug | 失败 | #52 | 构建失败，未执行分发 |
| TOA POS · Windows | release-debug | 成功（重试） | #51 | 均通过 |
| 自助收银 · Windows | staging | 平台拒绝 | — | 未提交 Jenkins |
| 自助收银 · Windows | test-prod | 平台拒绝 | — | 未提交 Jenkins |
| 自助收银 · Windows | release | 平台拒绝 | — | 未提交 Jenkins |
| 自助收银 · Windows | debug | 平台拒绝 | — | 未提交 Jenkins |
| 手持 POS · Android | test-prod | 成功 | #29 | 均通过 |
| 手持 POS · Android | pre-prod | 成功 | #30 | 均通过 |
| 手持 POS · Android | release | 成功（重试） | #33 | 均通过 |
| 手持 POS · Android | debug | 成功 | #32 | 均通过 |
| Tappo · Android | qc | 成功 | #22 | 均通过 |
| Tappo · Android | beta | 成功 | #23 | 均通过 |
| Tappo · Android | gray | 成功 | #24 | 均通过 |
| Tappo · Android | release | 成功 | #25 | 均通过 |
| Tappo Phone · Android | qc | 成功（重试） | #29 | 均通过 |
| Tappo Phone · Android | prod | 成功（重试） | #30 | 均通过 |

## 未通过项

### TOA POS debug

Jenkins #52 已完成 Flutter debug 编译阶段，但应用仓库 `main` 的 `scripts/build_windows.bat` 随后错误检查 Release 路径：

- `ERROR: build\windows\app.so not found - flutter build may have failed`
- `No fresh installer found`

流水线因此未生成安装包，DUFS 与钉钉阶段按预期跳过。

### 自助收银四个环境

平台在调用 Jenkins 前读取应用分支构建契约。当前 `self-checkout/main` 不包含 `--product` 参数、`product_type` 编译定义和双产品运行时配置，因此四项均返回 HTTP 400：

`该分支尚未实现 Kiosk 打包支持，请选择已支持 Kiosk 的分支，或先在应用仓库补齐双产品支持。`

当前 Jenkins 实际加载的 `jenkins/kiosk-windows.Jenkinsfile` 仍对所有分支统一传递 `--product`，远端未检测到针对 `main` 的特殊调用逻辑。

## 原始记录

- `data/qc-build-matrix-2026-10-01-main-delivery-recheck.md`
- `data/qc-build-matrix-2026-10-01-main-delivery-retry1.md`
- `data/qc-build-matrix-2026-10-01-main-delivery-retry2.md`
