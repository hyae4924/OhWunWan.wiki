# 오운완 - codestates final project

![logo](https://user-images.githubusercontent.com/71252588/173368837-f6f0ebae-6dec-4ecd-842b-5132b3961115.svg)

**오운완**은 "오늘 운동 완료"의 줄임말입니다. <br/>
운동을 하고, 인스타그램, 나이키 러닝 등 SNS에서 운동 인증을 하는 것을 모티브로 서비스를 구현했습니다. <br/>

오운완에서는 총 3개의 게시판을 통해, 운동에 더욱 몰입할 수 있습니다.<br/>

<ul>
  <li>
  오운완<br>
   매일 매일 운동을 인증하고, 다른 사람들의 동기부여를 받을 수 있습니다.
   </li>
  <li>
  1RM<br>
   벤치프레스, 데드리프트, 스쿼트의 3종목에 대해 자신의 기록을 도전하고, 다른 사람들과의 기록 비교를 통해 경쟁의식을 자극합니다.
   </li>
  <li>
  피드백<br>
   평소에 운동에 궁금하던 내용이나, 자세교정을 다른 유저에게 질문을 하여 좋은 운동습관 및 자세를 가질 수 있게 합니다.
   </li>
</ul>

**오운완**과 함께 운동을 시작해보세요!
<br>
<br>

# 기능 미리보기

## 로그인,로그아웃

<img width="500px" src="./.github/image/ohwunwan-login.gif">
<img width="500px" src="./.github/image/ohwunwan-logout.gif">
<p>
  카카오 oauth를 이용한 로그인입니다.<br>
  카카오에서 발급받은 토큰과 쿠키를 이용해 로그인을 구현했습니다
<p/>
<br>
<br>

## 게시물 종류와 마이페이지

<img width="500px" src="./.github/image/ohwunwan-postType.gif">
<img width="500px" src="./.github/image/ohwunwan-mypage.gif">
<ul>
  <li>
    게시물 종류<br>
      1. ohwunwan<br>
      2. 1rm<br>
      3. feedback
  </li>
  <br>
  <li>
    마이페이지<br>
    본인이 작성한 게시물들을 모두 모아 볼 수 있습니다.
  </li>
</ul>
<br>
<br>
<br>

## 게시물 생성, 삭제

<img width="500px" src="./.github/image/ohwunwan-post-upload.gif">
<img width="500px" src="./.github/image/ohwunwan-post-delete.gif">
<p>게시물 수정도 가능합니다</p>
<br>
<br>
<br>

## 게시물 좋아요, 좋아요 취소

<img width="500px" src="./.github/image/ohwunwan-like-create.gif">
<img width="500px" src="./.github/image/ohwunwan-like-delete.gif">
<br>
<br>
<br>

## 댓글 등록, 삭제

<img width="500px" src="./.github/image/ohwunwan-comment-create.gif">
<img width="500px" src="./.github/image/ohwunwan-comment-delete.gif">
 <p>댓글 수정도 가능합니다</p>
<br>
<br>
<br>

# 문제점(서버 측면에서의 문제점만 기술)

1.  **잘못된 요청에 대한 유효성 검사가 매우 부족함**
2.  **에러 처리가 매우 부족함 (잘못된 라우트 접근 시, 예기치 못한 에러 발생 시)**

    만약 에러 발생이 되었을 때 최후의 보루로 응답해 줄 수 있는 코드가 없음

    비동기적 에러 발생에 대한 처리가 없음

    예기치 못한 에러로 앱이 터졌을 때 처리가 없음

3.  **인증과 인가에 대한 미들웨어가 빈약함**
    인증에 대한 api를 만들어두었지만
    인증 api의 요청 응답 이후 다시 요청을 하기 때문에 플로가 매우 비효율적임.
    로그인 되어있는지 확인하기 위한 전용 api와
    미들웨어를 이용해 인증과 인가 확인을 하게끔 설계하도록 해야 함

4.  **개발 환경 분리가 되어있지 않음**
5.  **controller가 너무 스파게티임**

    유효성 검사부터 비즈니스 로직까지 한꺼번에 담고 있다 보니 가독성이 매우 떨어짐

    응답 유형이 200 400 500 모두 담겨있어 매우 별로임

    계층별로 나누고 역할 분담도 나누어야 함

6.  보안 취약

    cookie에 로그인 검증 토큰을 담아 전달하는 방식이기에 secure 옵션과 httpOnly 옵션을 부여해

    xss 공격에는 대비를 했지만 csrf 공격에 대비하지 못함

<br>
<br>

# 리펙토링버전

### [new-ohwunwan link](http://www.github.com/hyae4924/new-ohwunwan)
