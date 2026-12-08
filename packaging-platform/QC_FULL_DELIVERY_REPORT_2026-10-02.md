# devlop_qc 全工程构建与分发验证报告

## 结论

- 验证时间：2026-10-02 00:44 至 02:50（UTC+8）
- 分支：`devlop_qc`
- 范围：5 个工程、19 个环境组合
- 分发设置：全部开启 DUFS 上传与钉钉通知
- 最终结果：**19/19 成功，成功率 100%**
- 完整性审计：19 项均存在安装包产物与 DUFS 地址；Jenkins 日志均包含 `Verified DUFS upload` 和 `DingTalk notification accepted`。

首轮自助收银 `test-prod` 在 Jenkins 拉取打包仓库时遇到一次 GitHub TLS 握手中断，尚未进入业务构建。定向重试后正常完成，因此最终结果记为成功。

## 工程汇总

| 工程 | 结果 | DUFS | 钉钉 |
|---|---:|---:|---:|
| TOA POS · Windows | 5/5 成功 | 5/5 | 5/5 |
| 自助收银 · Windows | 4/4 成功 | 4/4 | 4/4 |
| 手持 POS · Android | 4/4 成功 | 4/4 | 4/4 |
| Tappo · Android | 4/4 成功 | 4/4 | 4/4 |
| Tappo Phone · Android | 2/2 成功 | 2/2 | 2/2 |

## 明细

| 工程 | 环境 | Jenkins | 安装包 | DUFS | 钉钉 |
|---|---|---:|---|---|---|
| TOA POS · Windows | test-prod | #53 | `toa-pos_test-prod_d977227920bb_53_toa_pos_windows_20261002_v3.9.1_test_prod_no_proxy.exe` | [下载](http://192.168.225.46:5000/dufs/TOA-POS-Windows/toa-pos_test-prod_d977227920bb_53_toa_pos_windows_20261002_v3.9.1_test_prod_no_proxy.exe) | 已接受 |
| TOA POS · Windows | pre-prod | #54 | `toa-pos_pre-prod_d977227920bb_54_toa_pos_windows_20261002_v3.9.1_pre_prod_no_proxy.exe` | [下载](http://192.168.225.46:5000/dufs/TOA-POS-Windows/toa-pos_pre-prod_d977227920bb_54_toa_pos_windows_20261002_v3.9.1_pre_prod_no_proxy.exe) | 已接受 |
| TOA POS · Windows | release | #55 | `toa-pos_release_d977227920bb_55_toa_pos_windows_20261002_v3.9.1_release_no_proxy.exe` | [下载](http://192.168.225.46:5000/dufs/TOA-POS-Windows/toa-pos_release_d977227920bb_55_toa_pos_windows_20261002_v3.9.1_release_no_proxy.exe) | 已接受 |
| TOA POS · Windows | debug | #56 | `toa-pos_debug_d977227920bb_56_toa_pos_windows_20261002_v3.9.1_debug_no_proxy.exe` | [下载](http://192.168.225.46:5000/dufs/TOA-POS-Windows/toa-pos_debug_d977227920bb_56_toa_pos_windows_20261002_v3.9.1_debug_no_proxy.exe) | 已接受 |
| TOA POS · Windows | release-debug | #57 | `toa-pos_release-debug_d977227920bb_57_toa_pos_windows_20261002_v3.9.1_release_debug_no_proxy.exe` | [下载](http://192.168.225.46:5000/dufs/TOA-POS-Windows/toa-pos_release-debug_d977227920bb_57_toa_pos_windows_20261002_v3.9.1_release_debug_no_proxy.exe) | 已接受 |
| 自助收银 · Windows | staging | #42 | `kiosk_windows_20261002_004540_v1.0.9_staging_none.exe` | [下载](http://192.168.225.46:5000/dufs/Kiosk-Windows/kiosk_windows_20261002_004540_v1.0.9_staging_none.exe) | 已接受 |
| 自助收银 · Windows | test-prod | #46（重试） | `kiosk_windows_20261002_023825_v1.0.9_test-prod_none.exe` | [下载](http://192.168.225.46:5000/dufs/Kiosk-Windows/kiosk_windows_20261002_023825_v1.0.9_test-prod_none.exe) | 已接受 |
| 自助收银 · Windows | release | #44 | `kiosk_windows_20261002_010118_v1.0.9_release_none.exe` | [下载](http://192.168.225.46:5000/dufs/Kiosk-Windows/kiosk_windows_20261002_010118_v1.0.9_release_none.exe) | 已接受 |
| 自助收银 · Windows | debug | #45 | `kiosk_windows_20261002_011558_v1.0.9_debug_none.exe` | [下载](http://192.168.225.46:5000/dufs/Kiosk-Windows/kiosk_windows_20261002_011558_v1.0.9_debug_none.exe) | 已接受 |
| 手持 POS · Android | test-prod | #34 | `hpos_test-prod_00023336eb28_34.apk` | [下载](http://192.168.225.46:5000/dufs/HANDHELP_POS/hpos_test-prod_00023336eb28_34.apk) | 已接受 |
| 手持 POS · Android | pre-prod | #35 | `hpos_pre-prod_00023336eb28_35.apk` | [下载](http://192.168.225.46:5000/dufs/HANDHELP_POS/hpos_pre-prod_00023336eb28_35.apk) | 已接受 |
| 手持 POS · Android | release | #36 | `hpos_release_00023336eb28_36.apk` | [下载](http://192.168.225.46:5000/dufs/HANDHELP_POS/hpos_release_00023336eb28_36.apk) | 已接受 |
| 手持 POS · Android | debug | #37 | `hpos_debug_00023336eb28_37.apk` | [下载](http://192.168.225.46:5000/dufs/HANDHELP_POS/hpos_debug_00023336eb28_37.apk) | 已接受 |
| Tappo · Android | qc | #26 | `tappo_android_20261002_020130_v2.4.10_qc_internal.apk` | [下载](http://192.168.225.46:5000/dufs/TAPPO/tappo_android_20261002_020130_v2.4.10_qc_internal.apk) | 已接受 |
| Tappo · Android | beta | #27 | `tappo_android_20261002_021403_v2.4.10_beta_internal.apk` | [下载](http://192.168.225.46:5000/dufs/TAPPO/tappo_android_20261002_021403_v2.4.10_beta_internal.apk) | 已接受 |
| Tappo · Android | gray | #28 | `tappo_android_20261002_022058_v2.4.10_gray_internal.apk` | [下载](http://192.168.225.46:5000/dufs/TAPPO/tappo_android_20261002_022058_v2.4.10_gray_internal.apk) | 已接受 |
| Tappo · Android | release | #29 | `tappo_android_20261002_023232_v2.4.10_release_internal.apk` | [下载](http://192.168.225.46:5000/dufs/TAPPO/tappo_android_20261002_023232_v2.4.10_release_internal.apk) | 已接受 |
| Tappo Phone · Android | qc | #31 | `tappo_phone_android_20261002_021005_v1.0.4_qc_internal.apk` | [下载](http://192.168.225.46:5000/dufs/TAPPO_PHONE/tappo_phone_android_20261002_021005_v1.0.4_qc_internal.apk) | 已接受 |
| Tappo Phone · Android | prod | #32 | `tappo_phone_android_20261002_022902_v1.0.4_prod_internal.apk` | [下载](http://192.168.225.46:5000/dufs/TAPPO_PHONE/tappo_phone_android_20261002_022902_v1.0.4_prod_internal.apk) | 已接受 |

## 原始记录

- `data/qc-build-matrix-2026-10-02-qc-full-delivery.md`
- `data/qc-build-matrix-2026-10-02-qc-full-delivery-retry1.md`
