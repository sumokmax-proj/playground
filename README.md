---
title: Korean Sentiment Analyzer
emoji: 🙂
colorFrom: blue
colorTo: pink
sdk: gradio
sdk_version: 6.20.0
app_file: app.py
pinned: false
---

# 한국어 감성 분석기

한국어 문장을 입력하면 AI 모델이 긍정/부정을 판단해주는 Gradio 앱입니다.

- **프레임워크**: [Gradio](https://gradio.app)
- **모델**: [`matthewburke/korean_sentiment`](https://huggingface.co/matthewburke/korean_sentiment) — 네이버 영화 리뷰(NSMC) 데이터로 파인튜닝된 한국어 DistilBERT 기반 감성분석 모델
- **호스팅**: [Hugging Face Spaces](https://huggingface.co/spaces) (무료)

## 로컬에서 실행하기

```bash
pip install -r requirements.txt
python app.py
```

브라우저에서 `http://127.0.0.1:7860` 접속.

## Hugging Face Spaces에 배포하기

이 저장소에는 배포에 필요한 파일(`app.py`, `requirements.txt`, 이 `README.md`의 상단 메타데이터)이 모두 준비되어 있습니다. Hugging Face에 배포하려면 아래 두 방법 중 하나를 사용하세요.

### 방법 1: Space를 만들고 파일을 붙여넣기 (가장 간단)

1. [huggingface.co](https://huggingface.co)에서 무료 계정 생성 (신용카드 불필요)
2. 우측 상단 프로필 → **New Space** 클릭
3. Space name 입력, **SDK: Gradio** 선택, Visibility는 Public/Private 원하는 대로 선택 → **Create Space**
4. 생성된 Space의 **Files** 탭에서 `app.py`, `requirements.txt` 파일을 각각 **Add file → Create a new file**로 만들고, 이 저장소의 내용을 그대로 복사해서 붙여넣기
5. 저장하면 자동으로 빌드가 시작되고, 1~2분 후 앱이 실행됩니다

### 방법 2: 이 GitHub 저장소를 Space의 git remote로 연결해서 push

1. 방법 1의 1~3단계로 Space를 먼저 생성
2. Space 페이지의 **Settings → Repository secrets/변수** 근처에서 git 클론 URL 확인 (예: `https://huggingface.co/spaces/<your-username>/<space-name>`)
3. 로컬(또는 이 저장소를 클론한 환경)에서:
   ```bash
   git remote add space https://huggingface.co/spaces/<your-username>/<space-name>
   git push space claude/sentiment-analyzer-app:main
   ```
   (Hugging Face 로그인 정보를 git credential로 입력해야 합니다 — Space 설정의 Access Token 사용)
4. push가 끝나면 Space가 자동으로 다시 빌드됩니다

> 참고: 이 세션에는 Hugging Face 자격증명이 연결되어 있지 않아 Claude가 직접 Space에 push할 수 없습니다. 위 단계는 사용자가 직접 수행해야 합니다.

## 참고 사항

- `sdk_version`은 이 코드를 검증할 때 설치된 Gradio 버전(6.20.0)으로 맞춰뒀습니다. Space 빌드가 실패하면 이 값을 Space가 지원하는 버전으로 낮춰보세요.
- 이 앱을 개발한 환경은 네트워크 정책상 huggingface.co 접근이 차단되어 있어, 실제 모델(`matthewburke/korean_sentiment`)을 내려받아 라벨 매핑(`LABEL_0`/`LABEL_1` → 부정/긍정)을 직접 검증하지는 못했습니다. Hugging Face Spaces에는 이 제약이 없으므로 배포 후 정상 동작할 것으로 예상되지만, 배포 후 라벨이 반대로 나오면 `app.py`의 `LABEL_MAP` 값을 서로 바꿔주세요.
