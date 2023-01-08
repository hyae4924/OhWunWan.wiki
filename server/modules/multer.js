const multer = require("multer");
const multerS3 = require("multer-s3");
const aws = require("aws-sdk");
aws.config.loadFromPath(__dirname + "/../config/s3.json");

// 문제점
// 1. s3버킷에 디렉토리없이 무분별하게 모두 담김
// 2. bucket명 노출
const s3 = new aws.S3();
const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: "ohwunwan.shop",
    // acl: "public-read",
    contentType: multerS3.AUTO_CONTENT_TYPE,
    key: function (req, file, cb) {
      cb(null, `${Date.now()}`);
    },
  }),
});
module.exports = upload;
