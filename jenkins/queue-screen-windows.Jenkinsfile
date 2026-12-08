pipeline {
  agent any
  options {
    skipDefaultCheckout(true)
    disableConcurrentBuilds()
    timestamps()
    buildDiscarder(logRotator(numToKeepStr: '20', artifactNumToKeepStr: '20'))
  }
  environment {
    PROJECT = 'queue-screen'
    DUFS_URL = 'http://192.168.225.46:5000/dufs/Queue-Screen-Windows-Native'
    DUFS_CREDENTIALS_ID = 'dufs'
    DINGTALK_CREDENTIALS_ID = 'dingtalk-webhook'
  }
  parameters {
    choice(name: 'REPOSITORY_URL', choices: ['https://git.can-dao.com/other-project/toa-meal-pick-up-screen-flutter.git'], description: '源码仓库')
    activeChoice(name: 'BRANCH', choiceType: 'PT_SINGLE_SELECT', filterable: true, filterLength: 1, description: 'GitLab 远端分支，可搜索；默认 qc/v1.0.1_win', script: groovyScript(script: [sandbox: false, script: '''
import jenkins.model.Jenkins
import hudson.security.ACL
import com.cloudbees.plugins.credentials.CredentialsProvider
import com.cloudbees.plugins.credentials.common.StandardUsernamePasswordCredentials
try {
  def credentialScope = Jenkins.get()
  def credential = CredentialsProvider.lookupCredentials(StandardUsernamePasswordCredentials.class, credentialScope, ACL.SYSTEM, []).find { it.id == 'candao-git-new' }
  if (!credential) return ['Git credential unavailable:disabled']
  def url = 'https://git.can-dao.com/other-project/toa-meal-pick-up-screen-flutter.git'
  def client = org.jenkinsci.plugins.gitclient.Git.with(hudson.model.TaskListener.NULL, new hudson.EnvVars(System.getenv())).using('git').getClient()
  client.addCredentials(url, credential)
  def branches = client.getRemoteReferences(url, 'refs/heads/*', true, false).keySet().collect { it.replaceFirst('^refs/heads/', '') }.sort()
  return branches ? branches.collect { it == 'qc/v1.0.1_win' ? it + ':selected' : it } : ['No remote branches:disabled']
} catch (Exception ignored) {
  return ['Unable to read remote branches:disabled']
}
'''], fallbackScript: [sandbox: true, script: "return ['Unable to read remote branches:disabled']"]))
    choice(name: 'ENVIRONMENT', choices: ['test-prod', 'pre-prod', 'release'], description: 'QC / 预生产 / 生产；与分支独立选择')
    booleanParam(name: 'UPLOAD_DUFS', defaultValue: false, description: '构建并归档成功后上传 DUFS')
    booleanParam(name: 'SEND_DINGTALK', defaultValue: false, description: '构建成功后发送钉钉通知')
  }
  stages {
    stage('Validate and checkout') {
      steps {
        deleteDir()
        checkout scm
        powershell '''
          $ErrorActionPreference = 'Stop'
          . "$env:WORKSPACE/jenkins/common.ps1"
          Assert-DeliveryOptions
          if ($env:ENVIRONMENT -notin @('test-prod', 'pre-prod', 'release')) { throw 'Unsupported queue screen environment' }
        '''
        script {
          if (params.REPOSITORY_URL != 'https://git.can-dao.com/other-project/toa-meal-pick-up-screen-flutter.git') { error('Invalid repository') }
          if (!params.BRANCH || !(params.BRANCH ==~ /[A-Za-z0-9][A-Za-z0-9._\/-]*/) || params.BRANCH.contains('..')) { error('Select a valid branch') }
          dir('source') {
            checkout([$class: 'GitSCM', branches: [[name: "refs/heads/${params.BRANCH}"]], userRemoteConfigs: [[url: params.REPOSITORY_URL, credentialsId: 'candao-git-new']], extensions: []])
          }
        }
      }
    }
    stage('Preflight') {
      steps {
        powershell '''
          $ErrorActionPreference = 'Stop'
          if (!(Test-Path -LiteralPath 'C:\Program Files (x86)\Inno Setup 6\ISCC.exe')) { throw 'Inno Setup 6 is missing' }
          if (!(Test-Path -LiteralPath 'source\scripts\core\build-package.ps1')) { throw 'Native queue screen build script is missing' }
        '''
      }
    }
    stage('Build installer') {
      steps {
        dir('source') {
          timeout(time: 60, unit: 'MINUTES') {
            powershell '''
              $ErrorActionPreference = 'Stop'
              $nativeEnvironment = switch ($env:ENVIRONMENT) {
                'test-prod' { 'qc' }
                'pre-prod' { 'preprod' }
                'release' { 'release' }
                default { throw "Unsupported queue screen environment: $env:ENVIRONMENT" }
              }
              & powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\core\build-package.ps1 -Env $nativeEnvironment
              if ($LASTEXITCODE -ne 0) { throw "Installer build failed: $LASTEXITCODE" }
            '''
          }
        }
      }
    }
    stage('Verify and archive') {
      steps {
        powershell '''
          $ErrorActionPreference = 'Stop'
          $nativeEnvironment = switch ($env:ENVIRONMENT) {
            'test-prod' { 'qc' }
            'pre-prod' { 'preprod' }
            'release' { 'release' }
            default { throw "Unsupported queue screen environment: $env:ENVIRONMENT" }
          }
          $suffix = if ($nativeEnvironment -eq 'release') { '' } else { "_$nativeEnvironment" }
          $names = @("queue_screen_caller$suffix.exe", "queue_screen_other$suffix.exe")
          $files = @(Get-ChildItem -LiteralPath 'source\build\outputs' -Filter '*.exe' -File -ErrorAction Stop | Where-Object { $_.Name -in $names })
          if ($files.Count -ne 2) { throw 'Both Caller and Other installers are required' }
          New-Item -ItemType Directory -Force -Path artifacts | Out-Null
          $sha = (git -C source rev-parse --short=12 HEAD).Trim()
          foreach ($file in $files) {
            if ($file.Length -le 0) { throw "Empty installer: $($file.FullName)" }
            $name = "queue-screen_${env:ENVIRONMENT}_${sha}_${env:BUILD_NUMBER}_$($file.Name)"
            $target = Join-Path artifacts $name
            Copy-Item -LiteralPath $file.FullName -Destination $target
            Get-FileHash -Algorithm SHA256 -LiteralPath $target | Format-List
          }
        '''
        archiveArtifacts artifacts: 'artifacts/*.exe', fingerprint: true
      }
    }
    stage('Upload DUFS') {
      when { expression { params.UPLOAD_DUFS } }
      steps {
        withCredentials([usernamePassword(credentialsId: env.DUFS_CREDENTIALS_ID, usernameVariable: 'DUFS_USER', passwordVariable: 'DUFS_PASSWORD')]) {
          powershell '''
            $ErrorActionPreference = 'Stop'
            . "$env:WORKSPACE/jenkins/common.ps1"
            Publish-Artifacts
          '''
        }
        archiveArtifacts artifacts: 'dufs-links.txt'
      }
    }
    stage('Notify DingTalk') {
      when { expression { params.SEND_DINGTALK } }
      steps {
        catchError(buildResult: 'SUCCESS', stageResult: 'UNSTABLE', catchInterruptions: false, message: 'DingTalk notification failed; package result is unchanged') {
          withCredentials([string(credentialsId: env.DINGTALK_CREDENTIALS_ID, variable: 'DINGTALK_WEBHOOK')]) {
            powershell '''
              $ErrorActionPreference = 'Stop'
              . "$env:WORKSPACE/jenkins/common.ps1"
              Send-BuildNotification
            '''
          }
        }
      }
    }
  }
}
