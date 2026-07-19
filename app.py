import gradio as gr
from transformers import pipeline

MODEL_NAME = "matthewburke/korean_sentiment"

LABEL_MAP = {
    "LABEL_0": "부정",
    "LABEL_1": "긍정",
}

classifier = pipeline("sentiment-analysis", model=MODEL_NAME)


def analyze(text):
    text = (text or "").strip()
    if not text:
        return {"문장을 입력해 주세요": 1.0}

    result = classifier(text)[0]
    label = LABEL_MAP.get(result["label"], result["label"])
    score = result["score"]
    other_label = "긍정" if label == "부정" else "부정"
    return {label: score, other_label: 1 - score}


demo = gr.Interface(
    fn=analyze,
    inputs=gr.Textbox(
        label="문장 입력",
        placeholder="분석하고 싶은 한국어 문장을 입력하세요...",
        lines=3,
    ),
    outputs=gr.Label(label="분석 결과"),
    title="한국어 감성 분석기",
    description="입력한 한국어 문장이 긍정적인지 부정적인지 AI 모델이 판단합니다.",
    examples=[
        ["오늘 정말 행복한 하루였어요!"],
        ["최악이었다. 다시는 안 갈 것 같다."],
        ["그냥 그랬어요, 나쁘지도 좋지도 않았어요."],
        ["친절하게 응대해주셔서 감사했습니다."],
    ],
)

if __name__ == "__main__":
    demo.launch()
