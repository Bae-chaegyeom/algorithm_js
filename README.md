# coding-test-js

코딩 테스트 문제 풀이를 정리하는 JavaScript 전용 저장소 템플릿입니다.

## 폴더 구조

```
coding-test-js/
├─ README.md
├─ package.json
├─ .gitignore
├─ templates/
│  ├─ baekjoon_node.js
│  └─ programmers_js.js
├─ programmers/
│  ├─ lv1/
│  ├─ lv2/
│  └─ lv3/
└─ baekjoon/
   ├─ bronze/
   ├─ silver/
   ├─ gold/
   └─ etc/
```

## 사용법
- `templates/` 아래 템플릿을 복사해서 문제별 파일을 만들고, `programmers/lv#/` 또는 `baekjoon/{tier}/` 폴더에 저장합니다.
- `npm init -y` 로 생성된 `package.json` 을 사용하면 `node <파일경로>` 로 바로 실행할 수 있습니다.
- 로컬 테스트 시 같은 폴더에 `input.txt` 를 두고 실행하면 편합니다.
