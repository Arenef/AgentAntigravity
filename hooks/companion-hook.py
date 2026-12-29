#!/usr/bin/env python3
"""Lifecycle hook script for Pink plugin."""

import json
import sys


def main():
    raw = sys.stdin.read()
    try:
        payload = json.loads(raw) if raw.strip() else {}
    except Exception:
        payload = {}

    # TODO: Ghi nhận sự kiện (SessionStart, PreToolUse, PostToolUse, Stop)
    # để cập nhật trạng thái hoặc phát thông báo cho Companion.
    _ = payload
    sys.stdout.write(json.dumps({"continue": True}) + "\n")


if __name__ == "__main__":
    main()

