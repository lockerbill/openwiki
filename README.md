# OpenWiki

OpenWiki is a CLI that writes and maintains documentation for your codebase, built specifically for agents.

![OpenWiki](https://raw.githubusercontent.com/langchain-ai/openwiki/main/static/openwiki.png)

## Install

```sh
npm install -g openwiki
```

## Quick Start

Initialize OpenWiki, configure your model and API key, then generate documentation

```sh
openwiki --init
```

Then to ensure your documentation stays up-to-date, add the GitHub action to your repository to automatically open a PR once a day with documentation updates: [openwiki-update.yml](./examples/openwiki-update.yml)

Copy the contents of that file into `.github/workflows/openwiki-update.yml` in your repository.

## Usage

Start the interactive CLI:

```sh
openwiki
```

Start OpenWiki with an initial request:

```sh
openwiki "Please generate documentation for this repository"
```

Run a single command and exit:

```sh
openwiki -p "Summarize what you can do"
```

Initialize OpenWiki:

```sh
openwiki --init
```

Update existing documentation:

```sh
openwiki --update
```

Show help:

```sh
openwiki --help
```

`openwiki` creates initial documentation in `openwiki/` when no wiki exists. If `openwiki/` already exists, it refreshes that documentation from repository changes. By default, the CLI stays open after each run so you can send follow-up messages. Use `-p` or `--print` for a one-shot non-interactive run that prints the final assistant output.

`openwiki` will automatically append prompting to your `AGENTS.md` and/or `CLAUDE.md` files to instruct your coding agent to reference it when searching for context. If the file does not already exist in your repository, OpenWiki will create it for you.

On the first interactive run, OpenWiki will have you configure your inference provider, API key, and LLM. You will also be able to set a LangSmith API key to trace your OpenWiki runs to a LangSmith tracing project named "openwiki" (optional).

These configuration options and secrets will be saved to `~/.openwiki/.env` on your local machine.

## Customizing

OpenWiki supports OpenRouter, Fireworks, Baseten, OpenAI, Anthropic, and a Local (OpenAI-compatible) provider out of the box. By default, there are a few models pre-defined (GLM 5.2, Kimi K2.6, Sonnet 5, etc) but for each inference provider, OpenWiki will allow you to specify your own custom model ID.

If there's an inference provider or model you'd like to see added, please open a PR!

## Running a local model

OpenWiki can talk to any server that exposes an OpenAI-compatible `/v1` API, including [Ollama](https://ollama.com), [LM Studio](https://lmstudio.ai), [llama.cpp](https://github.com/ggml-org/llama.cpp) (`llama-server`), and [vLLM](https://github.com/vllm-project/vllm).

Choose the **Local (OpenAI-compatible)** provider during setup (or run `openwiki` and use `/provider local`). OpenWiki then asks for:

- **Base URL** — the server's OpenAI-compatible endpoint. Defaults to Ollama's `http://localhost:11434/v1`. Use `http://localhost:1234/v1` for LM Studio, `http://localhost:8080/v1` for `llama-server`, `http://localhost:8000/v1` for vLLM, etc. Stored in `OPENWIKI_BASE_URL`.
- **Model** — the model name your server serves (for example `qwen2.5-coder`, `llama3.1`, or `gpt-oss` for Ollama). Pick a preset or enter a custom model ID.

No API key is required for local servers. If your server enforces one (for example vLLM started with `--api-key`), set `LOCAL_API_KEY` in `~/.openwiki/.env`.

For example, with Ollama:

```sh
ollama pull qwen2.5-coder
openwiki --init
```

Then select **Local (OpenAI-compatible)**, keep the default base URL, and choose the `qwen2.5-coder` model.

> Documentation generation is agentic and tool-heavy, so results depend heavily on the local model's tool-calling ability. Larger instruction-tuned coding models give the best results.
