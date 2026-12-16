// 公式の学習ページ。アプリの「公式教材」画面に出す。2026-12-15 に開けることを確かめた。
// Skill Builder のページは AWS のサインインが要る。無料で見られるものと、有料の購読が要るものがある。
(() => {
'use strict';
const G='https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/';
window.AIB_OFFICIAL=[
  {group:'試験の公式情報',items:[
    ['AWS資格ページ（日本語）','https://aws.amazon.com/jp/certification/certified-ai-business-strategist/','試験の概要、時間、料金、受験の申し込み。'],
    ['AWS資格ページ（英語）','https://aws.amazon.com/certification/certified-ai-business-strategist/','英語版。日本語版より先に更新されることがある。'],
    ['試験ガイド（HTML）',G+'ai-business-strategist-01.html','出題範囲、問題の形式、採点の説明。'],
    ['試験ガイド 分野1：AIの基礎',G+'ai-business-strategist-01-domain1.html','タスク1.1〜1.3と各スキル。'],
    ['試験ガイド 分野2：AI戦略と事業価値',G+'ai-business-strategist-01-domain2.html','タスク2.1〜2.3と各スキル。'],
    ['試験ガイド 分野3：ガバナンスと責任あるAI',G+'ai-business-strategist-01-domain3.html','タスク3.1〜3.3と各スキル。'],
    ['試験ガイド 分野4：組織の準備と変革',G+'ai-business-strategist-01-domain4.html','タスク4.1〜4.4と各スキル。'],
    ['出題される技術と概念',G+'aib-01-technologies-concepts.html','試験に出る概念の一覧。'],
    ['対象のAWSサービス',G+'aib-01-in-scope-services.html','試験の範囲に入るサービスの一覧。'],
    ['受験前の決まり','https://aws.amazon.com/certification/policies/before-testing/','申し込み、本人確認、言語の選び方。']
  ]},
  {group:'AWS Skill Builder の公式教材',items:[
    ['AIB-C01 の試験対策ページ','https://skillbuilder.aws/category/exam-prep/ai-business-strategist-business-AIB-C01','試験対策の教材がまとまっている。分野ごとの復習もここから開く。'],
    ['Exam Prep Plan（試験対策の学習プラン）','https://skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE','約11時間20分。英語。'],
    ['Official Practice Question Set（日本語）','https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--/B3F7Q7CP37','AWS公式の練習問題。約30分。'],
    ['Official Practice Question Set（英語）','https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N','英語版の練習問題。'],
    ['Exam Prep Overview（試験の概要）','https://skillbuilder.aws/learn/4SDQ9WSF9E/exam-prep-overview-aws-certified-ai-business-strategist-aibc01--english/RAFAYRTHRN','試験の形と準備の進め方。英語。'],
    ['Domain 1 Review（分野1の復習）','https://skillbuilder.aws/learn/MJJV59JGPH/domain-1-review-aws-certified-ai-business-strategist-aibc01--english/HYDBE95DFH','分野2〜4の復習は試験対策ページから開く。英語。'],
    ['AWS AI Business Strategist Learning Plan','https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN','試験範囲の考え方を学ぶ講座。約14時間30分。英語。']
  ]},
  {group:'問題の根拠によく使う公式資料',items:[
    ['責任あるAIレンズ','https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html','分野3の用途の定め方、危害の評価、監視。'],
    ['AWS CAF 概要','https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html','分野2と4の事業、人、ガバナンスの観点と変革の進め方。'],
    ['生成AIセキュリティ スコーピングマトリクス','https://aws.amazon.com/ai/security/generative-ai-scoping-matrix/','生成AIの使い方を5つの範囲に分け、守る所を決める。'],
    ['AWS「責任あるAI」','https://aws.amazon.com/ai/responsible-ai/','責任あるAIの観点と、AWSの道具。']
  ]}
];
})();
