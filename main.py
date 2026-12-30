"""Last-line deduper.

Reads the test file under /input; every distinct line
appears once, at its last occurrence, output ordered by
those last occurrences, byte-exact lines, single trailing
newline. Writes /output/output.txt plus aliases.
"""
import os


def dedupe(lines: list) -> list:
    last = {}
    for i, line in enumerate(lines):
        last[line] = i
    return [line for line, _ in sorted(last.items(), key=lambda kv: kv[1])]


def read_input() -> str:
    candidates = ["/input/input.txt", "/input.txt", "/input/data.txt"]
    if os.path.isdir("/input"):
        for name in sorted(os.listdir("/input")):
            path = os.path.join("/input", name)
            if os.path.isfile(path):
                candidates.append(path)
    for path in candidates:
        if os.path.isfile(path):
            with open(path, encoding="utf-8") as fh:
                return fh.read()
    return ""


def main() -> None:
    text = read_input()
    lines = text.split("\n")
    if lines and lines[-1] == "":
        lines.pop()
    kept = dedupe(lines)
    body = "\n".join(kept) + ("\n" if kept else "")
    os.makedirs("/output", exist_ok=True)
    for name in ("output.txt", "entry.txt", "result.txt"):
        with open(os.path.join("/output", name), "w", encoding="utf-8") as fh:
            fh.write(body)
    print(f"kept {len(kept)} of {len(lines)} lines in /output/output.txt")


if __name__ == "__main__":
    main()
