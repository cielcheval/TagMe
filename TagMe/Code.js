function doGet(e) {
  const page = e.parameter.page || "home";
  const pageMap = {
    home: "Home",
    input: "FeedbackInput",
    view: "FeedbackView",
  };

  const fileName = pageMap[page] || "Home";
  return HtmlService.createTemplateFromFile(fileName)
    .evaluate()
    .setTitle("フィードバックアプリ")
    .setSandboxMode(HtmlService.SandboxMode.IFRAME);
}

// HTMLテンプレート読み込み用
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}


// データ登録用
function saveFeedback(data) {
  const sheet = SpreadsheetApp.openById("https://docs.google.com/spreadsheets/d/1wuwz_bJkKO1k_f5w5PY1WpNHfivvPKS8X877-x0c1so/edit?gid=0#gid=0").getSheetByName("feedback");
  sheet.appendRow([new Date(), data.user, data.positive.join(","), data.negative.join(",")]);
  return "保存しました";
}

// データ取得用
function getFeedbacks(user) {
  const sheet = SpreadsheetApp.openById("https://docs.google.com/spreadsheets/d/1wuwz_bJkKO1k_f5w5PY1WpNHfivvPKS8X877-x0c1so/edit?gid=0#gid=0").getSheetByName("feedback");
  const values = sheet.getDataRange().getValues();
  return values.filter(r => r[1] === user).map(r => ({
    date: r[0],
    user: r[1],
    positive: r[2].split(","),
    negative: r[3].split(",")
  }));
}
