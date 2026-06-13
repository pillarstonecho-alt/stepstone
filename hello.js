// api/hello.js
export default function handler(req, res) {
  //브라우저로 접속했을 때 보여줄 메시지
  res.status(200).json({
   message: "안녕! 버셀로 만든 첫 번째 API야."
  });
}
