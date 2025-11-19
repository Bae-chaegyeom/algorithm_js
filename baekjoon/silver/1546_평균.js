const fs = require('fs');
const filePath = process.platform === 'linux' ? '/dev/stdin' : 'input.txt';
const input = fs.readFileSync(filePath).toString().trim().split('\n');

// TODO: 문제에 맞게 파싱
function solution() {
  // 예시:
  // const N = Number(input[0]);
  // const arr = input[1].split(' ').map(Number);

  let answer = 0;

  // 로직 작성

  return answer;
}

console.log(solution());
