/**
 * @param {*} args
 */

/*문제
문제 설명
정수 배열 arr와 2차원 정수 배열 queries이 주어집니다. queries의 원소는 각각 하나의 query를 나타내며, [s, e, k] 꼴입니다.

각 query마다 순서대로 s ≤ i ≤ e인 모든 i에 대해 k보다 크면서 가장 작은 arr[i]를 찾습니다.

각 쿼리의 순서에 맞게 답을 저장한 배열을 반환하는 solution 함수를 완성해 주세요.
단, 특정 쿼리의 답이 존재하지 않으면 -1을 저장합니다.

제한사항
1 ≤ arr의 길이 ≤ 1,000
0 ≤ arr의 원소 ≤ 1,000,000
1 ≤ queries의 길이 ≤ 1,000
0 ≤ s ≤ e < arr의 길이
0 ≤ k ≤ 1,000,000
입출력 예
arr	queries	result
[0, 1, 2, 4, 3]	[[0, 4, 2],[0, 3, 2],[0, 2, 2]]	[3, 4, -1]
입출력 예 설명
입출력 예 #1

첫 번째 쿼리의 범위에는 0, 1, 2, 4, 3이 있으며 이 중 2보다 크면서 가장 작은 값은 3입니다.
두 번째 쿼리의 범위에는 0, 1, 2, 4가 있으며 이 중 2보다 크면서 가장 작은 값은 4입니다.
세 번째 쿼리의 범위에는 0, 1, 2가 있으며 여기에는 2보다 큰 값이 없습니다.
따라서 [3, 4, -1]을 return 합니다.
*/
//queries를 순환하면서 query의 s, e, k를 확인해서 arr을 순환하면서
// arr[i] > k && s <= arr[i] && arr[i] <= e 인 것을 찾고 <--- 이 조건 아님
//그중에서 가장 작은 값을 찾을 것
//i의 범위가 s보다 크고 e보다 작야되 되는 거였음 조건 잘 확인하기
function solution(arr, queries) {
  let answer = [];
  for (let i = 0; i < queries.length; i++) {
    //queries 배열의 인자 순환하기
    let bucket = []; // arr순환하면서 조건에 맞는 값 넣을 배열 준비
    console.log("queries[i]인자 확인 : ", queries[i]);
    console.log("arr반복문 i번째", i);
    for (let k = queries[i][0]; k <= queries[i][1]; k++) {
      //arr 인자 순환하면서 조건문으로 확인)
      console.log("arr[k] :", arr[k]);
      console.log("s,e,k 확인 : ", queries[i][0], queries[i][1], queries[i][2]);
      if (arr[k] > queries[i][2]) {
        //k보다 큰지 확인하기
        bucket.push(arr[k]); // 조건에 맞으면 bucket 배열에 넣기 (여러개 있을 수 있음)
      }
      console.log("arr에서 빠지나?", arr);
      console.log("bucket은 어케돼있누", bucket);
    }
    //arr 배열 순회해서 bucket에 넣었다면 그중 최소값 answer에 넣기
    //조건에 안맞아서 -1이 들어간 경우도 있으므로 bucket의 배열 길이가 0 이상일때
    //Math.min()함수로 그중 제일 작은 값을 찾아서 넣어야함
    if (bucket.length === 0) {
      answer.push(-1);
    } else {
      answer.push(Math.min(...bucket));
    }
  }
  // 로직 작성

  return answer;
}

// 테스트용
function test() {
  const arr = [0, 1, 2, 4, 3];
  const queries = [
    [0, 4, 2],
    [0, 3, 2],
    [0, 2, 2],
  ];
  console.log(solution(arr, queries));
}

test();

module.exports = solution;
