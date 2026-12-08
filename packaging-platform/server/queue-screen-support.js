// Check the branch's native C# build contract before spending a Jenkins executor.
export async function queueScreenSupport(remotes, project, branch, environment) {
  const script = await remotes.sourceFile(project, branch, 'scripts/core/build-package.ps1');
  const native = /ValidateSet\([^)]*'qc'[^)]*'release'/.test(script || '');
  if (!native) {
    return { supported: false, reason: '该分支缺少取餐屏原生 C# 打包脚本，请选择包含 scripts/core/build-package.ps1 的分支。' };
  }
  if (environment !== 'pre-prod') return { supported: true, reason: '' };
  const config = await remotes.sourceFile(project, branch, 'src_csharp/CandaoQueueScreen/Services/ConfigService.cs');
  const supported = (script || '').includes("'preprod'") && (config || '').includes('toa-queue-screen-pre.can-dao.com.hk');
  return {
    supported,
    reason: supported ? '' : '该分支尚未实现取餐屏预生产打包支持，请先在应用仓库合并预生产环境改动，或改用 QC / 生产环境。'
  };
}
