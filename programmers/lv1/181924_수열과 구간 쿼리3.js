/**
 * @param {*} args
 */

/*문제
문제 설명
정수 배열 arr와 2차원 정수 배열 queries이 주어집니다. queries의 원소는 각각 하나의 query를 나타내며, [i, j] 꼴입니다.

각 query마다 순서대로 arr[i]의 값과 arr[j]의 값을 서로 바꿉니다.

위 규칙에 따라 queries를 처리한 이후의 arr를 return 하는 solution 함수를 완성해 주세요.

제한사항
1 ≤ arr의 길이 ≤ 1,000
0 ≤ arr의 원소 ≤ 1,000,000
1 ≤ queries의 길이 ≤ 1,000
0 ≤ i < j < arr의 길이
입출력 예
arr	queries	result
[0, 1, 2, 3, 4]	[[0, 3],[1, 2],[1, 4]]	[3, 4, 1, 0, 2]
입출력 예 설명
입출력 예 #1

각 쿼리에 따라 arr가 다음과 같이 변합니다.
arr
[0, 1, 2, 3, 4]
[3, 1, 2, 0, 4]
[3, 2, 1, 0, 4]
[3, 4, 1, 0, 2]
따라서 [3, 4, 1, 0, 2]를 return 합니다.
*/
//splice함수로 하면 될 것 같음
//queries 배열을 순차적으로 돌면서 (반복문)
//queries의 인자의 배열인 query의 i,j값을 바탕으로 arr[i]와 arr[j]를 바꾼다
function solution(arr, queries) {
  let answer = [];
  for (let k = 0; k < queries.length; k++) {
    let arrI = arr[queries[k][0]];
    let arrJ = arr[queries[k][1]];
    arr.splice(queries[k][0], 1, arrJ);
    arr.splice(queries[k][1], 1, arrI);
    console.log("arrI", arr[queries[k][0]]);
    console.log("arrJ", arr[queries[k][1]]);
    console.log("현재 query :", queries[k]);
    console.log("바뀐배열 :", arr);
  }
  answer = arr;
  return answer;
}

// 테스트용
function test() {
  const arr = [0, 1, 2, 3, 4];
  const queries = [
    [0, 3],
    [1, 2],
    [1, 4],
  ];

  console.log(solution(arr, queries));
}

test();

module.exports = solution;
