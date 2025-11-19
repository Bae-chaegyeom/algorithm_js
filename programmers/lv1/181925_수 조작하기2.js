/**
 * @param {*} args
 */

/*문제
문제 설명
정수 배열 numLog가 주어집니다. 처음에 numLog[0]에서 부터 시작해 "w", "a", "s", "d"로 이루어진 문자열을 입력으로 받아 순서대로 다음과 같은 조작을 했다고 합시다.

"w" : 수에 1을 더한다.
"s" : 수에 1을 뺀다.
"d" : 수에 10을 더한다.
"a" : 수에 10을 뺀다.
그리고 매번 조작을 할 때마다 결괏값을 기록한 정수 배열이 numLog입니다. 즉, numLog[i]는 numLog[0]로부터 총 i번의 조작을 가한 결과가 저장되어 있습니다.

주어진 정수 배열 numLog에 대해 조작을 위해 입력받은 문자열을 return 하는 solution 함수를 완성해 주세요.

제한사항
2 ≤ numLog의 길이 ≤ 100,000
-100,000 ≤ numLog[0] ≤ 100,000
1 ≤ i ≤ numLog의 길이인 모든 i에 대해 |numLog[i] - numLog[i - 1]|의 값은 1 또는 10입니다.
입출력 예
numLog	result
[0, 1, 0, 10, 0, 1, 0, 10, 0, -1, -2, -1]	"wsdawsdassw"
입출력 예 설명
입출력 예 #1

result인 "wsdawsdassw"를 따라 numLog[0]에서부터 시작해 조작을 하면 numLog의 값과 순서대로 일치합니다. 따라서 "wsdawsdassw"를 return 합니다.
Hint
"수 조작하기 1" 문제의 n값이 numLog[0]에 해당하며, 이 문제에서 주어진 numLog에 따라 "수 조작하기 1" 문제의 control을 구하는 문제라고 이해할 수 있습니다.

입출력 예 #1은 "수 조작하기 1" 문제의 입출력 예 #1과 같은 예시이므로 참고하시기 바랍니다.
*/
//numLog[i]와 numLog[i+1]을 비교해서 'w' 's' 'a' 'd'를 확인하여 answer에 담아야함
//numLog[0]은 wsad에 의해 변형되지 않은 시작 값이므로 numLog[0]부터 배열의 다음 인자와 비교하면 될 것 같음
//마지막 인자에서는 break문으로 빠져나와야 undefined와 비교하지 않음
function solution(numLog) {
  let answer = "";
  for (let i = 0; i < numLog.length; i++) {
    if (numLog[i + 1] === undefined) {
      break;
    }
    if (numLog[i] + 1 === numLog[i + 1]) {
      //w인 경우 +1과 같음
      answer += "w";
    } else if (numLog[i] - 1 === numLog[i + 1]) {
      //s인 경우 : -1과 같음
      answer += "s";
    } else if (numLog[i] + 10 === numLog[i + 1]) {
      //d인 경우 : +10과 같음
      answer += "d";
    } else {
      //나머지는 -10과 같을 것이므로
      answer += "a";
    }
  }

  return answer;
}

// 테스트용
function test() {
  const numLog = [0, 1, 0, 10, 0, 1, 0, 10, 0, -1, -2, -1];
  console.log(numLog[11], numLog[12]);
  console.log(solution(numLog));
}

test();

module.exports = solution;
