// dev-log.mjs
import { spawn } from 'child_process';

// 1. 强制开启颜色输出 (FORCE_COLOR=3 代表最高级别的颜色支持)
process.env.FORCE_COLOR = '3';

const child = spawn('npx', ['next', 'dev'], { 
  shell: true,
  env: process.env, // 将环境变量传递给子进程
  stdio: ['inherit', 'pipe', 'pipe']
});

const printWithTime = (data) => {
  const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
  const content = data.toString();
  
  if (content) {
    // 使用正侧表达式匹配行首，确保在保留颜色的同时插入时间戳
    const lines = content.split(/\r?\n/);
    lines.forEach((line, index) => {
      if (line.trim() || index < lines.length - 1) {
        // \x1b[90m 是灰色，\x1b[0m 是重置颜色
        process.stdout.write(`\x1b[90m[${time}]\x1b[0m ${line}\n`);
      }
    });
  }
};

child.stdout.on('data', printWithTime);
child.stderr.on('data', printWithTime);

child.on('close', (code) => process.exit(code));