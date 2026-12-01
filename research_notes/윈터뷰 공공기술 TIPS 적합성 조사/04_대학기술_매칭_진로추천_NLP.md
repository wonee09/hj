# 대학(산학협력단) 보유 공공기술 탐색 — 멘토 매칭·진로 추천·문서 분석·LLM 상담 계열 (2026-12-01 기준)

> **먼저 읽을 것 — 이 노트의 검증 한계**
> - 이 세션에서는 **원문 사이트 직접 접속이 전부 차단**되었다. `tb.kibo.or.kr`, `ntb.kr`, `kipris.or.kr`, `rnd.compa.re.kr`, `ipmarket.or.kr`, `ntis.go.kr`, `patents.google.com`, 각 대학 사이트 모두 WebFetch는 `ENOTFOUND`, curl은 연결 거부(프록시 403/000)였다. 사용할 수 있었던 것은 **웹 검색(WebSearch) 결과와 그 요약뿐**이다.
> - 따라서 아래 특허번호·명칭·출원인은 "검색엔진이 색인한 Google Patents/테크브릿지/대학 TLO 페이지의 제목과 요약"에서 얻은 것이고, **원문 페이지를 직접 열어 확인한 것은 한 건도 없다.** 등록 여부·법적 상태·발명자·청구항·TRL은 대부분 **미확인**이며 KIPRIS에서 재확인해야 한다.
> - 검증 등급 표기:
>   - **[A]** 검색 결과에 그 특허의 Google Patents 페이지가 직접 노출됨(결과 제목 = 번호 + 발명 명칭). 출원인은 검색 요약 기준.
>   - **[B]** 다른 특허 페이지의 인용·피인용/유사문헌 목록을 통해 번호·명칭·출원인이 전달됨. 해당 특허 페이지 자체는 검색 결과에 노출되지 않음. 병기한 Google Patents 링크는 번호로 구성한 확인용 링크이며 열람하지 못했다.
>   - **[C]** 대학 TLO 등 2차 페이지의 검색 요약으로만 확인.
> - 웹 검색도 세션 한도(200회, 전체 에이전트 공유)에 도달해 중단되었다. 테크브릿지 관련 마지막 2개 질의는 실행되지 못했다.
> - **LLM/생성형 AI 이후(2023~2026) 출원**은 ★로 표시했다.

---

## 1. 어떤 대학·연구실이 관련 등록 특허/이전 대상 기술을 보유하고 있는가? (후보 목록)

### Takeaway
"멘토-멘티 매칭"을 발명 명칭으로 하는 대학 산학협력단 특허는 여러 차례 검색에도 **한 건도 확인되지 않았다**. 대신 인접 기술(전문가 추천, 구인구직·직무 추천, 페르소나·지식 기반 대화, RAG 환각 저감, 지식 추적, 콜드스타트 추천, 신뢰도 평가, 한국어 교정·자동 채점)에서 번호가 확인된 대학 보유 후보가 30건가량 나왔고, 그중 **고려대 임희석 교수 연구실(NLP&AI)의 대화·LLM 특허군**이 유일하게 대학 TLO에 "이전 협의 가능"으로 올라 있는 것까지 확인되었다.

### Cited Findings

#### (가) LLM·대화형 AI — 현직자 지식 기반 AI 멘토/상담에 가장 가까운 군

| # | 대학 | 번호 | 발명 명칭 | 출원·공개 | 등급 | 비고 |
|---|---|---|---|---|---|---|
| 1 ★ | 고려대 산학협력단 (임희석 교수, 컴퓨터학과) | 등록번호 "1028758900000"(=10-2875890로 읽힘)이라는 검색 요약 1건. 다른 검색 요약은 "등록번호 확인 안 됨"이라고 함 → **번호 재확인 필요** | 신뢰성 있는 지식 기반 대화를 위한 발화 사후 정제 장치 및 방법 | 2023 출원, 2025 등록(RnDcircle 요약) | C | 고려대 TLO에 "AI 챗봇 환각을 줄이는 신뢰성 높은 지식 기반 발화 정제 기술"로 게시. 기술이전·통상실시권·전용실시권 협의 가능으로 표시. 키워드: RAG, LLM 환각 해결, 발화 사후 정제 |
| 2 | 고려대 산학협력단 | KR20240076978A | 지식 및 페르소나를 이용한 대화 모델 생성 장치 및 방법 | 우선일 2022-11-24, 공개 2024-05-31 | B | 발명자 미확인(임희석 교수 연결은 검색에서 확인되지 않음) |
| 3 ★ | 고려대 산학협력단 | KR20240117821A | 사람의 대화 격률을 반영한 지식 및 사용자 페르소나 기반 발화 생성 모델 (정확한 명칭 재확인 필요) | 출원 2023-01-26, 2024 공개 | B | |
| 4 ★(추정) | 고려대 산학협력단 | KR20250097160A | 후보군 없이 사용 가능한 페르소나-지식 기반 대화 장치 (정확한 명칭 재확인 필요) | 공개 2025-06-30 | B | 출원일 미확인 |
| 5 | 고려대 산학협력단 | KR20230072656A | 사전 학습 언어 모델 기반 대화 생성 장치 및 방법 | 우선일 2021-11-18, 공개 2023-05-25 | B | |
| 6 ★ | 고려대 산학협력단(검색 요약상; **출원인 재확인 필요**) | KR20250101267A | 심리위험인자 완화 콘텐츠 저작 도구 플랫폼 제공 방법 및 서버 | 출원 2023-12-27 | A(명칭)/출원인 불확실 | 메타버스에서 AI 아바타가 내담자와 공감적 대화를 하도록 제어 |
| 7 | 서울대 산학협력단 | KR101937778B1 | 인공지능을 이용한 기계학습 기반의 한국어 대화 시스템과 방법 및 기록매체 | 미확인 | A | LLM 이전 세대 |
| 8 | 포항공대 산학협력단 | KR101678787B1 | 자동질의응답 방법 및 그 장치 | 미확인 | B | LLM 이전 세대 |
| 9 | 가천대 산학협력단 → **이전 완료** | KR102293743B1 | AI Chatbot based Care System (인공지능 챗봇 기반 케어 시스템) | 미확인 | A | 2026-03-18 주식회사 노티파이로 권리 전부 이전 등록(검색 요약). 이전 불가 후보 |

- 1번: 고려대 TLO 페이지가 기술이전·통상실시권·전용실시권 협의 가능으로 표시하고 키워드에 RAG·LLM 환각 해결·발화 사후 정제를 둠 — [고려대 TLO tech-transfer/4340](https://tlo.korea.ac.kr/tech-transfer/4340)
- 1번: "2023 출원, 2025 등록", 희망 협업 형태는 기술양도·전용실시권·통상실시권·공동 과제 수행·기술지도/자문. 원리는 생성 답변이 소스 지식과 맞는지 판단한 뒤 지식에서 뽑은 개체명과 기존 발화로 근거에 맞게 재생성 — [RnDcircle grounded-domain-llm](https://app.rndcircle.io/tech-matching/tap/grounded-domain-llm)
- 1번 등록번호: 한 검색 요약은 "임희석 명의 '신뢰성 있는 지식 기반 대화를 위한 발화 사후 정제 장치 및 방법'(등록번호 1028758900000)"이라고 했고, 같은 기술을 겨냥한 다른 검색 요약은 "등록번호와 담당 연락처는 확인되지 않았다"고 함. 상충 — [고려대 TLO tech-transfer/4340](https://tlo.korea.ac.kr/tech-transfer/4340)
- 2~5번: 고려대 산학협력단 명의, 번호·명칭·일자는 Google Patents 유사문헌/인용 목록 경유 — 노출된 페이지 [KR102199928B1](https://patents.google.com/patent/KR102199928B1/ko), [KR20200021162A](https://patents.google.com/patent/KR20200021162A/ko); 확인용 링크 [KR20240076978A](https://patents.google.com/patent/KR20240076978A/ko), [KR20240117821A](https://patents.google.com/patent/KR20240117821A/ko), [KR20250097160A](https://patents.google.com/patent/KR20250097160A/ko), [KR20230072656A](https://patents.google.com/patent/KR20230072656A/ko)
- 6번 — [KR20250101267A](https://patents.google.com/patent/KR20250101267A/ko)
- 7번 — [KR101937778B1](https://patents.google.com/patent/KR101937778B1/ko)
- 8번: 면접/질의응답 검색 결과의 인용 목록 경유 — 노출 페이지 [KR102261199B1](https://patents.google.com/patent/KR102261199B1/ko); 확인용 [KR101678787B1](https://patents.google.com/patent/KR101678787B1/ko)
- 9번 — [KR102293743B1](https://patents.google.com/patent/KR102293743B1/en)

#### (나) 사람-사람 매칭·전문가 추천·구인구직 매칭

| # | 대학 | 번호 | 발명 명칭 | 출원·공개 | 등급 | 비고 |
|---|---|---|---|---|---|---|
| 10 | 한국외국어대 연구산학협력단 | KR20240021387A | 구인구직 매칭 방법 및 시스템 | 출원 2022-08-10 | B | 등록 여부·내용 미확인 |
| 11 | 한국외국어대 연구산학협력단 | KR20230134711A | 산학 연계 프로젝트를 위한 연구자 매칭 장치, 매칭 방법 및 컴퓨터 프로그램 | 출원 2022-03-15 | A | Google Patents 상태 "Ceased"(소멸/취하 계열)로 표시 → 이전 대상 부적합 가능성 |
| 12 | 충북대 산학협력단 | KR20190122334A | 소셜 네트워크 시스템 기반의 질의 응답 서비스 제공을 위한 전문가 추천 방법 및 전문가 추천 시스템 | 우선일 2018-04-20, 공개 2019-10-30 | B | 질문에 맞는 답변자(전문가) 추천 — 멘토 추천과 구조가 가장 유사. 등록 여부·발명자 미확인 |
| 13 | 충북대 산학협력단 | 번호 미확인 | 양방향 취업 매칭 서비스 시스템 (및 "산학연 협력 매칭 서비스 시스템") | 미확인 | B(명칭만) | 전북대 전문가 추천 특허의 피인용 목록에서 명칭만 확인. 별도 검색에서 번호를 찾지 못함 |
| 14 | 전북대 산학협력단 + (주)유엠텍 (공동) | KR20130134046A | 하이브리드 협업적 여과 방법을 이용한 코사인 유사도 기반 전문가 추천 장치 및 방법 | 출원 2012-05-30 | A | 2018년 이전. 공개번호만 확인, 등록 여부 미확인. 기업 공동 출원 |
| 15 | 동의대 산학협력단 | KR20230127044A | 마이 데이터를 활용한 직무 추천 시스템 및 이를 활용한 직무 추천 방법 | 출원 2022-02-24, 공개 2023-08-31 | B | 발명자·등록 여부 미확인(추가 검색에서도 원문 미노출) |
| 16 | 한국기술교육대 산학협력단 | KR20200094917A | 취업 정보 제공 시스템 및 제공 방법 | 출원 2019-01-31, 공개 2020-08-10 | B | 직업능력 연구 대학. 세부 내용 미확인 |
| 17 | 경복대 산학협력단 | KR101454426B1 | 취업 매칭을 통한 취업 관리 시스템 | 출원 2013-05-24, 등록공고 2014-11-04 | B | 2018년 이전 |
| 18 | 서울시립대 산학협력단 | KR101390220B1 | 소프트웨어 버그 정정을 위한 적합한 개발자 추천 방법 및 장치 | 미확인 | A | 과업-사람 매칭 참고 |

- 10·11번 — [KR20230134711A](https://patents.google.com/patent/KR20230134711A/ko); 확인용 [KR20240021387A](https://patents.google.com/patent/KR20240021387A/ko)
- 12번: 충북대 산학협력단 명의, 피인용 목록 경유 — 노출 페이지 [KR101859620B1](https://patents.google.com/patent/KR101859620B1/ko), [KR101458588B1](https://patents.google.com/patent/KR101458588B1/ko); 확인용 [KR20190122334A](https://patents.google.com/patent/KR20190122334A/ko)
- 13·14번 — [KR20130134046A](https://patents.google.com/patent/KR20130134046A/ko)
- 15~17번: 직무 추천/취업 매칭 검색의 인용 목록 경유 — 노출 페이지 [KR20220121324A](https://patents.google.com/patent/KR20220121324A/en), [KR20100077388A](https://patents.google.com/patent/KR20100077388A/ko); 확인용 [KR20230127044A](https://patents.google.com/patent/KR20230127044A/ko), [KR20200094917A](https://patents.google.com/patent/KR20200094917A/ko), [KR101454426B1](https://patents.google.com/patent/KR101454426B1/ko)
- 18번 — [KR101390220B1](https://patents.google.com/patent/KR101390220B1/ko)

#### (다) 추천 알고리즘 기반기술 (콜드스타트·GNN)

| # | 대학 | 번호 | 발명 명칭 | 출원·공개 | 등급 | 비고 |
|---|---|---|---|---|---|---|
| 19 | 한양대 산학협력단 | KR102454317B1 | 가상 사용자 및 상품 증강을 이용한 콜드-스타트 문제 해결 방안 | 2022 공고(검색 요약) | A | GAN 기반 가상 사용자·상품 증강. 신규 멘토/멘티 콜드스타트에 응용 가능 |
| 20 | 네이버 + 한양대 산학협력단 (공동) | KR20200107389A | 생성적 적대 신경망에 기반한 평점 증강 및 아이템 추천 방법 및 시스템 | 우선일 2019 | A | 기업 공동 권리 → 단독 이전 어려울 수 있음 |
| 21 ★ | 성균관대 산학협력단 | KR20240126272A | 잔차 연결을 이용하여 그래프 신경망 모델을 학습시키는 방법 및 상기 방법을 수행하는 그래프 신경망 모델 학습 장치 | 우선일 2023-02 | A | 범용 GNN 학습 기법. 추천 적용 여부 미확인 |

- [KR102454317B1](https://patents.google.com/patent/KR102454317B1/ko), [KR20200107389A](https://patents.google.com/patent/KR20200107389A/ko), [KR20240126272A](https://patents.google.com/patent/KR20240126272A/ko)

#### (라) 진로·역량·학습자 모델링·지식 추적

| # | 대학 | 번호 | 발명 명칭 | 출원·공개 | 등급 | 비고 |
|---|---|---|---|---|---|---|
| 22 ★(추정) | 고려대 산학협력단 | KR20250070833A | Device and method of tracing knowledge using difficulty information for English proficiency assessment (영어 능력 평가를 위한 난이도 정보 이용 지식 추적 장치 및 방법 — 국문 명칭 재확인 필요) | 2025 공개 | B | 지식 추적(KT) 직접 해당. 출원일 미확인 |
| 23 | 제주대 산학협력단 | KR20150063180A | 의사결정 트리를 이용한 취업 가능성 예측 방법 | 미확인 | A | 2018년 이전 |
| 24 | 대구대 산학협력단 | KR101754821B1 | 학사 취업 연동 통합관리 시스템 | 미확인 | A | 적성·역량 검사 → 추천 전공·교과목 설계, 취업 대상 회사 연계 |
| 25 | 한양대 산학협력단 → **이전 완료** | KR101642577B1 | 효과적인 학습 독려와 가이드 및 학습 전략 수립 서비스 제공을 위한 스마트 개인화 학습 가이드 방법 및 시스템 | 2014 출원(검색 요약) | A | 주식회사 올인원 에듀테크로 권리 이전 표시 |
| 26 | 한양대 산학협력단 | KR20130125622A | 감성 이벤트 온톨로지에 기반하여 학습 컨텐츠를 제공하는 장치 및 방법 | 미확인 | A | 학습 몰입 유지(이탈 방지 인접) |
| 27 | 인하대 산학협력단 | KR101598567B1 | 맞춤형 학습 동영상 제공을 위한 학습레벨 추론 서버, 장치, 시스템 및 방법 그리고 기록매체 | 미확인 | A | |
| 28 | 충남대 산학협력단 | KR101333129B1 | 기초학력 향상도 평가 시스템 | 미확인 | A | 교육 효과 측정 인접, 구세대 |

- 22번: 지식 추적 검색의 인용 목록 경유 — 노출 페이지 [KR102213478B1](https://patents.google.com/patent/KR102213478B1/en?oq=kr+10-2213478); 확인용 [KR20250070833A](https://patents.google.com/patent/KR20250070833A/ko)
- [KR20150063180A](https://patents.google.com/patent/KR20150063180A/ko), [KR101754821B1](https://patents.google.com/patent/KR101754821B1/ko), [KR101642577B1](https://patents.google.com/patent/KR101642577B1/ko), [KR20130125622A](https://patents.google.com/patent/KR20130125622A/ko), [KR101598567B1](https://patents.google.com/patent/KR101598567B1/ko), [KR101333129B1](https://patents.google.com/patent/KR101333129B1/ko)

#### (마) 문서 분석·한국어 글쓰기 평가/교정

| # | 대학 | 번호 | 발명 명칭 | 등급 | 비고 |
|---|---|---|---|---|---|
| 29 | 부산대 산학협력단 | KR20210084915A | 머신러닝 기반 주관식 자동 채점 시스템 (명칭은 검색 요약 기준, 재확인 필요) | B | 서술형 답안 자동 채점 → 자소서 평가로 확장 가능성 |
| 30 | 부산대 산학협력단 | KR101573854B1 | 관계어 기반 확률추정 방법을 이용한 통계적 문맥의존 철자오류 교정 장치 및 방법 | A | 한국어 맞춤법/문법 검사기 연구실 계열로 보임(연구실명 미확인) |
| 31 | 부산대 산학협력단 | KR20190133624A | 실시간 오류 후보 생성을 이용한 문맥의존 철자오류 교정 장치 및 방법 | A | 2018년 이후 공개 |
| 32 | 부산대 산학협력단 | KR20150017507A, KR101495240B1 | 한국어 어휘 의미망을 이용한 문맥 철자오류 교정 장치 및 방법 / 교정 어휘 쌍을 이용한 통계적 문맥 철자오류 교정 장치 및 방법 | A | 구세대 |
| 33 | 출원인 재확인 필요(검색 요약은 부산대로 서술) | KR102604758B1 | 사용자 정보를 이용한 맞춤법 검사 시스템 및 방법 | A(명칭) | 등록특허(B1). 출원인 확정 못 함 |
| 34 | 포항공대 산학협력단 | KR101482430B1 | 전치사 교정 방법 및 이를 수행하는 장치 | A | 영어 문법 오류 교정 |

- 29번: 자동 채점 검색의 인용 목록 경유 — 노출 페이지 [WO2014069741A1](https://patents.google.com/patent/WO2014069741A1); 확인용 [KR20210084915A](https://patents.google.com/patent/KR20210084915A/ko)
- [KR101573854B1](https://patents.google.com/patent/KR101573854B1/ko), [KR20190133624A](https://patents.google.com/patent/KR20190133624A/ko), [KR20150017507A](https://patents.google.com/patent/KR20150017507A/ko), [KR101495240B1](https://patents.google.com/patent/KR101495240B1/ko), [KR102604758B1](https://patents.google.com/patent/KR102604758B1/ko), [KR101482430B1](https://patents.google.com/patent/KR101482430B1/ko)
- (특허 아님) 딥러닝 기반 자기소개서 분석 솔루션 'ARI'를 국립한밭대 산학협력단 온톨로지 연구소가 기업들과 공동 개발했다는 약 8년 전 기사가 있음. 항목-내용 적합성, 표절 여부, 역량 평가를 종합 판단. 특허·현재 상태는 미확인 — [국민일보](https://www.kmib.co.kr/article/view.asp?arcid=0012698613)

#### (바) 신뢰·품질

| # | 대학 | 번호 | 발명 명칭 | 등급 | 비고 |
|---|---|---|---|---|---|
| 35 | 충북대 산학협력단 (발명자에 유재수 포함 — 검색 요약) | KR101859620B1 | 온라인 소셜 네트워크에서 신뢰성 기반의 콘텐츠 추천 방법 및 시스템 | A | 사용자 행위·콘텐츠 데이터로 사용자 신뢰도 점수 산출 |
| 36 | 충북대 산학협력단 | KR101677684B1 | 소셜 미디어에 대한 사용자 행위 분석을 기반으로 한 신뢰성 평가 방법 및 장치 (명칭 재확인 필요) | B | |
| 37 | 고려대 산학협력단 | KR20200082218A | 비신뢰 데이터에 대한 신뢰도 검증 방법 | A | 리뷰 데이터 대상인지 미확인 |

- [KR101859620B1](https://patents.google.com/patent/KR101859620B1/ko), 확인용 [KR101677684B1](https://patents.google.com/patent/KR101677684B1/ko), [KR20200082218A](https://patents.google.com/patent/KR20200082218A/ko)

#### (사) 참고 — 대학 보유가 아니거나 출원인 미확인 (이전 후보 아님)
- KR20220121324A "직무 역량 기반 직업 추천 서비스 방법 및 시스템": 채용공고와 대학 교육과정을 수집해 기계학습으로 직무 정보를 매칭, 현재 역량 대비 추가 요구 역량 제시. 출원인 미확인 — [KR20220121324A](https://patents.google.com/patent/KR20220121324A/en)
- KR20210091679A "역량 측정 도구 생성 방법": NCS 능력단위를 직무 능력 정의로 사용, 커리큘럼·직무 추천. 출원인 미확인 — [KR20210091679A](https://patents.google.com/patent/KR20210091679A/ko)
- WO2023096254A1 "인공지능 기반 직업 매칭 시스템": 이력서·자기소개서·SNS 게시글로 구직자-기업 정합률 산출. 출원인은 산학협력단 아님(검색 요약) — [WO2023096254A1](https://patents.google.com/patent/WO2023096254A1/ko)
- KR101752854B1 "아이디어 제안자 역량 진단 시스템 및 방법": 멘토 매칭·멘토링 협약 절차 포함. 출원인 미확인 — [KR101752854B1](https://patents.google.com/patent/KR101752854B1/ko)
- KR102199928B1 "사용자 페르소나를 고려한 대화형 에이전트 장치 및 방법": 출원인 미확인 — [KR102199928B1](https://patents.google.com/patent/KR102199928B1/ko)
- KR102319077B1 "온라인 지원자 이력 제공 및 채용 방법, 장치, 및 시스템"(우선일 2020-12-18, 등록 2021-10-29): 출원인 미확인 — [KR102319077B1](https://patents.google.com/patent/KR102319077B1/ko)
- KR102213478B1(AI 기반 사용자 지식 추적 시스템), KR102398317B1·KR102398319B1(뤼이드, 교육 콘텐츠 추천), KR102507809B1(닥터송), KR20230140722A(엔에이치엔다이퀘스트): 기업 보유 또는 출원인 미확인 — [KR102213478B1](https://patents.google.com/patent/KR102213478B1/en?oq=kr+10-2213478), [KR20200021162A](https://patents.google.com/patent/KR20200021162A/ko)
- NCS 기반 교육과정 관련 KR102283466B1은 개인 출원(검색 요약) — [KR20210091679A](https://patents.google.com/patent/KR20210091679A/ko)

### Inferences
- 윈터뷰의 TIPS 핵심기술로 연결하기 쉬운 순서(추론): ① 고려대 임희석 교수 연구실의 **지식·페르소나 기반 대화 + 발화 사후 정제(RAG 환각 저감)** 묶음(1~5번) → "현직자 지식 기반 AI 멘토" 과제의 근거 특허, ② 충북대 **질의응답 전문가 추천**(12번) + **신뢰도 평가**(35·36번) → 멘토 추천·멘토 신뢰도, ③ 한양대 **콜드스타트 증강**(19번) → 신규 멘토·멘티 매칭, ④ 고려대 **지식 추적**(22번) → 멘티 준비도 모델링, ⑤ 부산대 **주관식 자동 채점·한국어 교정**(29~31번) → 자소서 첨삭.
- 멘토-멘티 매칭 자체를 청구하는 대학 특허가 검색되지 않은 점은, 이 영역이 대학보다 기업(플랫폼 사업자) 출원 중심일 가능성을 시사한다. 다만 원문 DB를 조회하지 못한 상태의 부재 확인이므로 "없다"고 단정할 수 없다.
- 고려대 2~4번은 번호가 연속 계열이고 주제가 같아 동일 연구실 패밀리일 가능성이 높으나, 발명자는 확인하지 못했다.
- 등급 B 항목은 원문 페이지가 색인되지 않은 것이라 번호 오기 가능성이 A보다 높다. 계약 검토 전 KIPRIS에서 번호를 반드시 대조해야 한다.

### Gaps
- 모든 후보의 **TRL, 발명자(대부분), 등록 여부, 연차료 납부·존속 여부, 청구항 범위**: 원문 접근 차단으로 미확인.
- KAIST, 연세대, POSTECH, UNIST, GIST, DGIST, 중앙대, 경희대, 숭실대, 세종대, 건국대, 동국대, 이화여대, 아주대, 경북대, 전남대, 강원대: 이번 검색에서 대상 기술 범위에 드는 특허가 **노출되지 않았다**(보유하지 않는다는 뜻이 아니라 조회 수단이 없었다는 뜻).
- 이력서·자기소개서 자동 분석/평가, AI 작성 탐지·표절 탐지, 경력 궤적 예측, 스킬 온톨로지/직무 지식그래프, NCS 역량 매핑, 사용자 이탈 예측, LLM 튜터링(2024~2026 출원): 대학 산학협력단 명의 특허를 **한 건도 찾지 못했다**. 2025~2026 출원분은 공개 전(출원 후 18개월)일 수 있다.
- 충북대 "양방향 취업 매칭 서비스 시스템"의 번호, 한국외대 KR20240021387A의 내용·법적 상태.

---

## 2. 각 기술의 특허번호·명칭·권리자·등록 여부·요약·TRL

### Takeaway
번호와 명칭은 1번 질문의 표에 정리했으나, 등록(B1) 표기까지 확인된 것은 일부이고 **TRL은 어떤 후보에서도 확인되지 않았다.** 핵심 원리가 검색 요약으로 확인된 것은 아래 항목뿐이다.

### Cited Findings
- **등록특허(B1) 표기가 번호로 확인되는 대학 후보**: KR102454317B1(한양대), KR101859620B1·KR101677684B1(충북대), KR101937778B1(서울대), KR101678787B1·KR101482430B1(포항공대), KR101754821B1(대구대), KR101598567B1(인하대), KR101333129B1(충남대), KR101573854B1·KR101495240B1(부산대), KR101390220B1(서울시립대), KR101454426B1(경복대) — [KR102454317B1](https://patents.google.com/patent/KR102454317B1/ko), [KR101859620B1](https://patents.google.com/patent/KR101859620B1/ko)
- **공개(A) 단계 번호만 확인된 후보**(등록 여부 미확인): KR20240076978A, KR20240117821A, KR20250097160A, KR20230072656A, KR20250070833A, KR20250101267A, KR20240021387A, KR20230134711A, KR20190122334A, KR20230127044A, KR20200094917A, KR20240126272A, KR20210084915A, KR20190133624A, KR20200082218A, KR20130134046A, KR20150063180A, KR20130125622A — [KR20230134711A](https://patents.google.com/patent/KR20230134711A/ko)
- 고려대 발화 사후 정제: 생성된 답변이 소스 지식과 얼마나 맞는지 판단하고, 지식에서 추출한 개체명과 기존 발화를 활용해 근거에 맞게 다시 생성 — [RnDcircle](https://app.rndcircle.io/tech-matching/tap/grounded-domain-llm)
- 전북대·유엠텍 KR20130134046A: 내용 기반 유사도와 협업 기반 유사도를 결합(하이브리드 협업 여과, 코사인 유사도)해 전문성이 높게 분류된 전문가를 추천 — [KR20130134046A](https://patents.google.com/patent/KR20130134046A/ko)
- 충북대 KR101859620B1: 각 사용자의 행위 데이터와 콘텐츠 데이터를 이용해 3가지 분석으로 사용자 신뢰도 점수를 계산하고 신뢰성 기반으로 콘텐츠 추천 — [KR101859620B1](https://patents.google.com/patent/KR101859620B1/ko)
- 한양대 KR102454317B1: GNN이 아니라 GAN 기반으로 가상 사용자·상품을 증강해 콜드스타트를 해결 — [KR102454317B1](https://patents.google.com/patent/KR102454317B1/ko)
- 네이버·한양대 KR20200107389A: GAN 기반 평점 증강, 콜드스타트 사용자 추천 상황에서 실험 평가 — [KR20200107389A](https://patents.google.com/patent/KR20200107389A/ko)
- 한국외대 KR20230134711A: 유사 연구 분야의 연구자·팀·연구실을 연결하는 것이 목적 — [KR20230134711A](https://patents.google.com/patent/KR20230134711A/ko)
- 대구대 KR101754821B1: 성격유형·적성·능력·핵심역량 검사 결과를 DB화해 추천 전공과 학년별 추천 교과목을 자동 설계, 취업 대상 회사 요청 교과목을 제공하는 산학 협력 관리부 포함 — [KR101754821B1](https://patents.google.com/patent/KR101754821B1/ko)
- 한양대 KR20130125622A: 학습자 클러스터와 감정 전이 모델로 학습 에피소드를 추천해 몰입 유도 — [KR20130125622A](https://patents.google.com/patent/KR20130125622A/ko)
- 부산대 문맥의존 철자오류 교정: 사전 검색으로 해결할 수 없는 문맥 철자오류를 찾아 대치어 제시 — [KR101573854B1](https://patents.google.com/patent/KR101573854B1/ko)

### Inferences
- 공개번호(A)만 확인된 2022~2025 출원 건은 심사 중이거나 등록 직후일 가능성이 있어, 등록 전이면 "출원 중 특허의 실시권/양도" 형태로 협상해야 한다.
- 2012~2016년 출원 등록특허는 존속기간(출원 후 20년)은 남았더라도 연차료 미납 소멸 가능성이 있고, TIPS 평가에서 기술 신규성 근거로는 약하다.

### Gaps
- TRL: 전 후보 미확인. 대학 SMK(기술소개자료)에 통상 기재되나 SMK PDF에 접근하지 못했다.
- 각 후보의 정확한 출원번호(10-YYYY-NNNNNNN): 미확인. 테크브릿지·KIPRIS 조회에는 출원번호가 가장 확실하다.

---

## 3. 기술이전 플랫폼 등재 여부, 타 기업 이전 여부

### Takeaway
"이전 협의 가능"으로 플랫폼 등재가 확인된 것은 고려대 발화 사후 정제 기술 1건뿐이고, 이미 기업으로 넘어간 것이 2건(한양대→올인원 에듀테크, 가천대→노티파이), 소멸 표시가 1건(한국외대 연구자 매칭) 확인되었다.

### Cited Findings
- 고려대 "AI 챗봇 환각을 줄이는 신뢰성 높은 지식 기반 발화 정제 기술": 고려대 기술사업화 플랫폼에 기술이전·통상실시권·전용실시권 협의 가능으로 게시 — [고려대 TLO](https://tlo.korea.ac.kr/tech-transfer/4340)
- 같은 기술이 RnDcircle 기술매칭(SMK)에도 게시됨 — [RnDcircle SMK](https://app.rndcircle.io/tech-matching/smk)
- 한양대 KR101642577B1(스마트 개인화 학습 가이드): 주식회사 올인원 에듀테크로 권리 이전 표시 — [KR101642577B1](https://patents.google.com/patent/KR101642577B1/ko)
- 가천대 KR102293743B1(AI 챗봇 기반 케어 시스템): 2026-03-18 주식회사 노티파이로 권리 전부 이전 등록 — [KR102293743B1](https://patents.google.com/patent/KR102293743B1/en)
- 한국외대 KR20230134711A: 상태 "Ceased" — [KR20230134711A](https://patents.google.com/patent/KR20230134711A/ko)
- 고려대 임희석 교수의 한국어 LLM KULLM은 현대자동차, 유라클, 가온플랫폼 등에 기술이전됨(특허가 아니라 모델 기술이전 실적) — [고려대 TLO 연구자 1684](https://tlo.korea.ac.kr/researcher/1684)
- 충북대는 연구자 특허 기반으로 응용분야를 탐색하는 "공공기술 이전 Matching System"을 운영 — [충북대 CTOM](https://ctom.cbnuholdings.com/)
- 한국공학대는 SMK 목록 게시판을 운영 — [한국공학대 SMK 목록](https://sac.tukorea.ac.kr/companySupport/techMarket/tech/smk/smkList.hs?sso=ok)

### Inferences
- 대학 특허는 플랫폼에 "이전 희망"으로 올라 있지 않아도 산학협력단에 문의하면 대부분 협상 가능하다(직무발명은 산학협력단 귀속이 원칙). 등재 여부보다 권리 존속 여부와 공동 출원인 유무가 실제 제약이 된다.
- 네이버 공동(20번), 유엠텍 공동(14번) 건은 공동 권리자 동의가 필요해 이전 난도가 높다.

### Gaps
- 나머지 후보의 NTB·미래기술마당·IP-Market·테크브릿지 등재 여부: 사이트 접속 불가로 미확인.
- 통상실시권 설정 이력(특허등록원부): 미확인.

---

## 4. 연구실의 논문·정부과제·창업·기술이전 이력

### Takeaway
연구실 단위 이력이 확인된 곳은 고려대 임희석 교수 연구실(NLP&AI) 하나이며, 나머지 후보는 발명자·연구실조차 확정하지 못했다.

### Cited Findings
- 임희석 교수(고려대 컴퓨터학과)는 한국어 특화 LLM KULLM과 임베딩 모델 KURE를 개발했고 RAG 기반 환각 완화를 연구. KULLM은 현대자동차·유라클·가온플랫폼 등에 기술이전 — [고려대 TLO 연구자 1684](https://tlo.korea.ac.kr/researcher/1684)
- 고려대 NLP&AI 연구실은 EMNLP 2023에 논문 6편을 발표했고, 지식 기반 대화의 사후 발화 정제 방법 논문은 엔씨소프트와의 공동연구 결과 — [인공지능신문](https://www.aitimes.kr/news/articleView.html?idxno=29765)
- 같은 연구실의 교육 분야 논문: "최신 대화형 에이전트 기반 상용화 교육 플랫폼 오류 분석"(이승준·박찬준·서재형·임희석) — [KoreaScience](https://www.koreascience.kr/article/JAKO202210459409090.pdf)
- 한국연구재단 기술사업화센터 자료(2024-08-26)에 "고려대(임희석) LLM 기반 자연어처리 연구(챗봇시스템 구름 개발·운영)" 기술소개 PDF가 있음(본문 미열람) — [NRF TCC PDF](http://system.nrftcc.kr/upload/tblTech/1_%EA%B3%A0%EB%A0%A4%EB%8C%80(%EC%9E%84%ED%9D%AC%EC%84%9D)_LLM%EA%B8%B0%EB%B0%98%20%EC%9E%90%EC%97%B0%EC%96%B4%EC%B2%98%EB%A6%AC%20%EC%97%B0%EA%B5%AC(%EC%B1%97%EB%B4%87%EC%8B%9C%EC%8A%A4%ED%85%9C%20%EA%B5%AC%EB%A6%84%20%EA%B0%9C%EB%B0%9C%EC%9A%B4%EC%98%81).pdf)
- 페르소나 기반 한국어 대화 모델 논문(한글 및 한국어 정보처리 학술대회 2021)이 고려대 계열로 검색됨(저자 미확인) — [KoreaScience](https://koreascience.kr/article/CFKO202130060718834.pdf)
- 충북대 KR101859620B1의 발명자에 유재수가 포함됨(검색 요약) — [KR101859620B1](https://patents.google.com/patent/KR101859620B1/ko)
- (특허 없음, 연구만 확인) 딥러닝 기반 이분된 지식 추적 모델 DiKT 학위논문 — [ScienceON](https://scienceon.kisti.re.kr/srch/selectPORSrchArticle.do?cn=DIKO0015944398&dbt=DIKO)
- (특허 없음, 논문만 확인) 대학 학사 상담용 프로필 인지 RAG 챗봇 hoBIT — [arXiv 2608.26604](https://arxiv.org/pdf/2608.26604)

### Inferences
- 고려대 임희석 연구실은 기업 기술이전 실적과 LLM·RAG·교육 대화 에이전트 연구를 함께 갖추고 있어, TIPS 과제에서 기술이전 + 위탁/공동연구를 묶는 파트너로 가장 설득력이 있다.
- 충북대 전문가 추천·신뢰성 평가 특허군은 유재수 교수 연구실 계열일 가능성이 있으나, 12·36번의 발명자는 확인하지 못했다.

### Gaps
- NTIS 과제 이력: ntis.go.kr 접속 불가로 전 후보 미확인.
- 한양대 콜드스타트 특허(19·20번), 부산대 교정·채점 특허(29~33번), 성균관대 GNN(21번), 동의대·한기대·한국외대 건의 발명자·연구실: 미확인.
- 각 연구실의 창업 이력: 미확인.

---

## 5. 산학협력단/기술지주 이전 창구, 대학기술지주의 TIPS 운영사 여부

### Takeaway
TIPS 운영사로 확인된 대학기술지주는 서울대·고려대·부산대(및 부산지역대학연합)·한국공학대이며, 서울대기술지주는 2026년 3월 대학기술지주 중 유일하게 스케일업 팁스 운영사에도 선정되었다. 고려대는 후보 기술 보유 대학과 TIPS 운영사가 일치한다.

### Cited Findings
- 서울대기술지주: 2026년 3월 중기부 '스케일업 팁스 일반형' 운영사 선정, 대학기술지주회사 중 유일. 초기 단계 TIPS 운영권도 보유 — [머니투데이](https://www.mt.co.kr/future/2026/03/09/2026030910173596929), [플래텀](https://platum.kr/archives/283147), [서울대기술지주 TIPS](https://snutechholdings.snu.ac.kr/tips/)
- 고려대기술지주: 팁스 공식 사이트 운영기관 페이지에 등재. 2009년 설립, 투자 업종 ICT·바이오·헬스케어·제조·AI·콘텐츠 등 전 산업, 평균 지분율 12.1% — [jointips 고려대기술지주](https://www.jointips.or.kr/bbs/board.php?bo_table=partner&wr_id=55)
- 부산대기술지주: 팁스 운영기관 페이지 등재, 투자 업종 전 산업 — [jointips 부산대기술지주](https://www.jointips.or.kr/bbs/board.php?bo_table=partner&wr_id=132)
- 부산지역대학연합기술지주(10기): 운영기관 페이지 등재 — [jointips](https://jointips.or.kr/bbs/board.php?bo_table=partner&wr_id=45)
- 서울대기술지주: 팁스 운영기관 페이지 등재, 평균 지분율 9.8% — [jointips 서울대기술지주](https://www.jointips.or.kr/bbs/board.php?bo_table=partner&wr_id=60)
- 한국공학대학교기술지주회사: TIPS 운영사 선정(약 4개월 전 발표로 표시) — [더브이씨](https://thevc.kr/koreanationaluniversityofengineeringtechnologyholdingcompany)
- 한양대기술지주: 2018년 팁스 운영사 선정 결과 자료에 등장. 현재 자격은 미확인 — [한국기술지주회사협회](https://www.kath.or.kr/press/?bmode=view&idx=12396112)
- 대학의 팁스 운영사는 주로 기술지주회사 중심으로 선정되어 왔음 — [전자신문](https://www.etnews.com/20240802000151)
- 2026년 기준 운영사 총 149곳이라는 수치는 컨설팅 업체 블로그 자료로 공식 출처가 아님 — [haebomlaw](https://haebomlaw.com/2026-tips-partners-guide/)
- 기술이전 창구(검색으로 URL이 확인된 것):
  - 고려대 기술사업화 플랫폼 — [tlo.korea.ac.kr](https://tlo.korea.ac.kr/en)
  - 충북대 산학협력단 기술이전 안내, 특허 문의 043-261-3495 — [기술이전안내](https://sanhak.cbnu.ac.kr/bbs/content.php?co_id=6201), [충북대 CTOM](https://ctom.cbnuholdings.com/)
  - KAIST 기술가치창출원 기술이전 — [itvc.kaist.ac.kr](https://itvc.kaist.ac.kr/sub0301)
  - 연세대 연구처/산학협력단 보유 특허(KIPRIS 연동 검색) — [research.yonsei.ac.kr](https://research.yonsei.ac.kr/research/foundation/patent.do)
  - POSTECH 산학협력단 — [aif.postech.ac.kr](https://aif.postech.ac.kr/kor/index.do)
  - 서강대 기술이전 플랫폼 — [sogangtech.com](https://www.sogangtech.com/en)
  - 전북대 기술사업화지원플랫폼(수익 배분: 산단 발굴 시 발명자 60%·산단 40%) — [tlo.jbnu.ac.kr](http://tlo.jbnu.ac.kr/board/content.php?pvcode=transfer&lnb=3010)
  - 동국대 산학협력단 기술이전 절차(발명 신고·상담 → 기술분석·SMK → 협상 → 계약) — [rnd.dongguk.edu](https://rnd.dongguk.edu/ko/page/sub/sub0501_01.do)
  - 경희대 연구처·산학협력단 기술이전(양도/전용실시권/통상실시권) — [research.khu.ac.kr](https://research.khu.ac.kr/research/user/contents/view.do?menuNo=6400067)
  - 인천대 산학협력단 보유 특허 검색 — [indigo.inu.ac.kr](https://indigo.inu.ac.kr/rnd/tech/list.do)

### Inferences
- 고려대는 "이전 협의 가능으로 게시된 LLM 대화 기술 + TIPS 운영사인 기술지주"가 한 대학 안에 있어, 기술이전과 TIPS 추천을 함께 타진할 수 있는 조합이다. 다만 기술이전 여부가 TIPS 추천을 보장하지는 않는다.

### Gaps
- 연세대·KAIST·POSTECH·성균관대·한양대(현재)·충북대·동의대·한국외대 기술지주의 2026년 TIPS 운영사 자격: 미확인. 공식 목록은 jointips.or.kr 운영기관 메뉴에서 확인해야 한다.
- 부산대·한양대·성균관대·동의대·한국기술교육대·한국외대 산학협력단의 기술이전 담당 전화/이메일: 미확인(충북대 특허 문의 번호만 확인).

---

## 테크브릿지 등재 기술 (코디네이터 추가 지시 사항)

### Takeaway
테크브릿지(tb.kibo.or.kr)는 **이 세션에서 직접 접속이 차단**되어 사이트 내 검색을 수행하지 못했고, 검색엔진 site 제한 검색으로도 멘토 매칭·진로 추천·자소서 분석·상담 챗봇 계열의 등재 기술을 **한 건도 확정하지 못했다.** 아래는 시도한 방법과, 검색엔진에 노출됐지만 내용을 확인하지 못한 URL이다. 추정으로 채운 항목은 없다.

### Cited Findings
- **시도 1 — 직접 접속**: `curl https://tb.kibo.or.kr/` → HTTP 000(프록시 연결 거부). WebFetch → `getaddrinfo ENOTFOUND tb.kibo.or.kr`(세션 허용 도메인 밖). 로그인 필요 여부·동적 렌더링 여부는 판단할 단계까지 가지 못했다.
- **시도 2 — 검색엔진 도메인 제한 검색**(tb.kibo.or.kr 한정, 4회 실행): 키워드 "멘토링·멘토 매칭", "직무 추천·진로 추천·구인구직 매칭·자기소개서·이력서", "상담 챗봇·대화 에이전트·역량 분석·학습자 맞춤", "멘토 멘티 멘토링 시스템 산학협력단", "취업 추천·구직자·직무 역량", "챗봇·대화 시스템·질의응답". 관련 기술 상세 페이지는 노출되지 않음. 추가 2회(추천 시스템/학습자 맞춤, KST 번호 조회)는 검색 한도 소진으로 미실행.
- 테크브릿지는 기술보증기금이 운영하며, 대학·연구소 보유 기술을 중소기업에 이전하고 사업화를 지원. 절차는 예비검토 → 기술탐색·중개 → 기술이전계약 → 자금지원 → 사후관리 — [기술이전제도](https://tb.kibo.or.kr/ktbs/board/info/menual/menual03.do)
- AI 기반 매칭·추천 시스템 KTMS(1단계 텍스트 패턴 매칭, 2단계 키워드 유사도, 3단계 DNN 매칭)로 수요기술과 공급기술(특허)을 연결 — [플랫폼 소개](https://tb.kibo.or.kr/ktbs/board/info/menual/menual06.do)
- 공공연 미활용 특허를 특가로 제공하는 "특가기술이전" 제도가 있음 — [특가기술 소개](https://tb.kibo.or.kr/ktbs/special/marketing/applicationInfo.do)
- 검색엔진에 색인된 진입 URL: 이전대상기술 찾기 — [supplyTechSearchList.do](https://tb.kibo.or.kr/ktbs/tech/supply/supplyTechSearchList.do), 통합검색 — [totalSearchListView.do](https://tb.kibo.or.kr/ktbs/totalsearch/totalSearchListView.do), 기술노하우관 — [techKnowhowList.do](https://tb.kibo.or.kr/ktbs/tech/supply/techKnowhowList.do), 도입희망기술 매칭 목록 — [demandTechMatchingList.do](https://tb.kibo.or.kr/ktbs/demandTechMatchingList.do)
- 기술 상세 페이지 URL 패턴은 `https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST…` 형태이고, 상세 화면에서 KIPRIS 출원 정보와 KTMS 수요·공급·기업 매칭 결과를 함께 보여줌 — [예시 KST2019007496](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2019007496)
- 테크브릿지는 NTB 공급 데이터를 연계해 싣고 있음(URL 파라미터 `data_supply_nm=NTB`) — [focOrgStats 예시](https://tb.kibo.or.kr/ktms/focOrgStats/view.do?data_supply_cd=01&data_supply_nm=NTB&firstEDate=&firstOrderBy=&firstPage=&firstSDate=&gubun=supply&page=2360&rbsIdx=322&tech_nm=&tech_no=KST2014038176)
- 특허 공보 PDF를 출원번호로 바로 여는 URL 패턴이 색인되어 있음: `…/ktbs/common/selectPubPdfImage.do?applno=<출원번호 13자리>&tableGbn=patentNomal` — [예시](https://tb.kibo.or.kr/ktbs/common/selectPubPdfImage.do?applno=1020210113143&tableGbn=patentNomal)
- **노출됐으나 주제와 무관한 것으로 요약된 상세 페이지**(대상 기술 아님): 인천대 산학협력단 신호 인식 방법, 고려대 산학협력단 기술(주제 미상) — [KST2015210501](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2015210501), [KST2015132072](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2015132072); 연세대·건양대 D6 수용체 변이체, 성균관대 애드혹 네트워크 — [KST2015127299](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2015127299), [KST2015144653](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2015144653); ETRI 푸시 알림, 대화형 음성인터페이스 과제 기술 — [KST2016018041](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2016018041), [KST2015099088](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2015099088)
- **"멘토 멘티 멘토링 시스템 산학협력단" 질의에 노출됐지만 내용을 확인하지 못한 테크브릿지 공보 PDF**(검색 요약은 "멘토링 관련 없음, 그중 하나는 세종대 얼굴 조작 탐지"라고만 함. 어느 번호가 무엇인지 미확인 — 의뢰인이 직접 열어 확인 권장):
  - 등록 10-2629848 (공고 2024-01-25) — [PDF](https://tb.kibo.or.kr/ktbs/common/selectPubPdfImage.do?applno=1020210113143&tableGbn=patentNomal)
  - 등록 10-2567942 (공고 2023-08-17) — [PDF](https://tb.kibo.or.kr/ktbs/common/selectPubPdfImage.do?applno=1020210105009&tableGbn=patentNomal)
  - 등록 10-2200120 (공고 2021-01-07) — [PDF](https://tb.kibo.or.kr/ktbs/common/selectPubPdfImage.do?applno=1020180146131&tableGbn=patentNomal)
  - 등록 10-2579052 (공고 2023-09-14) — [PDF](https://tb.kibo.or.kr/ktbs/common/selectPubPdfImage.do?applno=1020230019994&tableGbn=patentNomal)
  - 등록 10-2406870 (공고 2022-06-10) — [PDF](https://tb.kibo.or.kr/ktbs/common/selectPubPdfImage.do?applno=1020200043703&tableGbn=patentNomal)
  - 공개 10-2023-0029220 — [PDF](https://tb.kibo.or.kr/ktbs/common/selectOpenPdfImage.do?applno=1020210111461&tableGbn=patentNomal)
- 주제 키워드 검색에 걸렸으나 기술명 미확인인 상세 페이지 — [KST2019025853](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2019025853), [KST2016014188](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2016014188), [KST2018003837](https://tb.kibo.or.kr/ktms/supplyTe/view.do?rbsIdx=110&TECH_NO=KST2018003837) (검색 요약상 한양대·한림대 산학협력단 특허가 포함됨, 주제 미확인)
- 테크브릿지 기술동향 게시판에 "AI 기반 교육 서비스"(중소기업기술로드맵 인공지능, 2022~2024) 자료가 있음(이전 대상 기술이 아니라 로드맵 자료) — [기술동향 635](https://tb.kibo.or.kr/ktbs/board/tech-trend/tech_trend.do?mode=view&articleNo=635&article.offset=320&articleLimit=10)
- 2025년 하반기 "기술이전사업화R&D" 및 "산학연 Collabo R&D(컨소시엄형)" 시행계획 공고가 테크브릿지 공지에 게시됨(본문 미열람) — [공지 1660](https://tb.kibo.or.kr/ktbs/board/notice/notice.do?D+%EC%8B%9C%ED%96%89%EA%B3%84%ED%9A%8D+%EA%B3%B5%EA%B3%A0+=&articleNo=1660&mode=view&title=2025%EB%85%84+%ED%95%98%EB%B0%98%EA%B8%B0+%EA%B8%B0%EC%88%A0%EC%9D%B4%EC%A0%84%EC%82%AC%EC%97%85%ED%99%94R)

### Inferences
- 테크브릿지 상세 페이지는 검색엔진에 제목이 모두 "Tech-Bridge, TechBridge, 테크브릿지…"로 색인되어 있어, 외부 검색으로는 주제별 탐색이 사실상 되지 않는다. **사이트 내 "이전대상기술 찾기" 검색을 의뢰인이 직접 수행하는 것이 유일하게 실효성 있는 방법**이다.
- 테크브릿지가 NTB 데이터를 연계하고 상세 화면에 KIPRIS 정보를 띄우는 구조이므로, 1번 질문의 후보 특허 다수는 테크브릿지에서 출원인명("○○대학교 산학협력단") + 키워드로 검색될 가능성이 있다. 다만 확인하지 못했다.
- 테크브릿지 경유 이전은 기보의 기술이전 중개 및 후속 자금(보증)과 연결되므로, 같은 특허라도 대학 TLO 직접 접촉보다 테크브릿지 중개 경로가 자금 측면에서 유리할 수 있다. 구체 조건은 미확인이다.

### Gaps
- 테크브릿지에 실제 등재된 멘토링·진로 추천·자소서 분석·상담 챗봇 계열 대학/공공연 기술의 기술명·보유기관·특허번호·상세 URL: **직접 조회 불가로 한 건도 확보하지 못함.**
- 위 공보 PDF 6건과 KST 3건의 발명 명칭·출원인: 미확인.
- 로그인 없이 상세 정보(희망 거래 유형, 기술료 등)가 열람되는지: 미확인.
- 보완 출처로 지정된 NTB·미래기술마당·KIPRIS도 같은 사유로 접속하지 못했다. Google Patents는 검색엔진 색인 경유로만 활용했다.

### 의뢰인용 테크브릿지 추천 검색어
"이전대상기술 찾기" 또는 통합검색에서 단독 키워드로 먼저 넣고, 결과가 많으면 출원인/보유기관을 "산학협력단" 또는 대학명으로 좁힌다. 발명 명칭은 서비스 용어보다 특허식 표현이 잘 걸린다.

- **멘토 매칭 계열**: 멘토, 멘토링, 멘티, 멘토 매칭, 멘토 추천, 전문가 추천, 전문가 매칭, 답변자 추천, 상호 추천, 사용자 매칭
- **구인구직·직무 계열**: 구인구직 매칭, 취업 매칭, 직무 추천, 직업 추천, 일자리 추천, 채용 추천, 인재 추천, 구직자, 채용공고, 직무 적합도
- **진로·역량 계열**: 진로 추천, 진로 설계, 경력 경로, 커리어, 역량 진단, 역량 분석, 직무 역량, 직무능력, NCS, 국가직무능력표준, 교과목 추천, 학습 경로
- **문서 분석 계열**: 자기소개서, 이력서, 입사지원서, 포트폴리오, 자동 채점, 서술형 평가, 글쓰기 평가, 첨삭, 문장 교정, 맞춤법, 표절, 생성 텍스트 판별
- **면접 계열**: 면접, 모의면접, 면접 평가, 답변 평가, 발화 분석
- **대화형 AI 계열**: 챗봇, 상담 챗봇, 대화 시스템, 대화 모델, 대화 에이전트, 페르소나, 질의응답, 언어 모델, 거대 언어 모델, 검색 증강, 지식 기반 대화, 발화 생성, 환각
- **학습자 모델링 계열**: 지식 추적, 학습자 모델, 맞춤형 학습, 개인화 학습, 튜터링, 학습 진단, 문항 추천
- **추천 기반기술 계열**: 추천 시스템, 협업 필터링, 콜드 스타트, 그래프 신경망, 지식 그래프, 온톨로지
- **신뢰·품질 계열**: 신뢰도 평가, 평판, 리뷰 신뢰, 허위 리뷰, 이탈 예측, 중도 탈락
- **보유기관으로 역검색**(이 노트의 후보 보유 기관): 고려대학교 산학협력단, 충북대학교 산학협력단, 한양대학교 산학협력단, 부산대학교 산학협력단, 한국외국어대학교 연구산학협력단, 동의대학교 산학협력단, 한국기술교육대학교 산학협력단, 성균관대학교산학협력단
- **번호로 직접 확인**: 1번 질문 표의 공개/등록번호를 KIPRIS에서 출원번호로 바꾼 뒤 테크브릿지 검색창에 입력. 공보 PDF는 `selectPubPdfImage.do?applno=<출원번호>` 패턴으로 열린다(등록공보 기준, 위 예시 참조).
