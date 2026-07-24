def chunk_text(text: str, size: int = 700, overlap: int = 100) -> list[str]:
    """Naive fixed-size character chunking with overlap.

    Good enough to start with and easy to explain in an interview. If you
    want a step up later: split on paragraph/sentence boundaries first
    (e.g. with a simple regex or nltk) so chunks don't cut mid-sentence,
    then pack sentences up to `size` characters.
    """
    text = text.strip()
    if not text:
        return []

    chunks = []
    start = 0
    step = max(size - overlap, 1)
    while start < len(text):
        chunk = text[start : start + size].strip()
        if chunk:
            chunks.append(chunk)
        start += step
    return chunks
