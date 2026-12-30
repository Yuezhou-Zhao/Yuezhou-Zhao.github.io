window.RESEARCH = {
  "featured": "partial",
  "home": "none",
  "links": {
    "code": "",
    "demo": ""
  },
  "results": [],
  "workflowNote": "LangGraph · arXiv and web search · 8 model calls maximum per question",
  "runs": {
    "full": {
      "question": "What is self-consistency decoding for language models?",
      "answer": "Self-consistency is a decoding strategy for chain-of-thought prompting that replaces naive greedy decoding [2203.11171v4]. It samples a diverse set of reasoning paths, then selects the most consistent answer by marginalizing over those paths [2203.11171v4]. The approach is based on the idea that a complex reasoning problem can be solved through multiple different reasoning paths that lead to the same correct answer [2203.11171v4].\n\nDetails that the sources do not give:\n- The source does not specify implementation settings such as the number of sampled paths or the exact marginalization procedure.",
      "calls": 5,
      "seconds": 7.54,
      "sources": [
        "https://arxiv.org/abs/2203.11171v4"
      ],
      "workflow": [
        {
          "name": "Plan",
          "description": "The planner kept this as one question.",
          "path": "Question → Planner → Subquestions",
          "retry": ""
        },
        {
          "name": "Search",
          "description": "The search agent queried arXiv.",
          "path": "Parallel search   ·   arXiv + Web → Shared sources",
          "retry": ""
        },
        {
          "name": "Check evidence",
          "description": "The sources covered the question, so there was no second search.",
          "path": "Evidence missing? ↩ Refine the query and search once more",
          "retry": ""
        },
        {
          "name": "Write",
          "description": "The writer drafted three sentences. All of them cite the same paper.",
          "path": "Supported evidence → Draft → Numbered citations",
          "retry": ""
        },
        {
          "name": "Verify",
          "description": "The checker found supporting text for all three sentences. Nothing was rewritten or removed.",
          "path": "Unsupported claim? ↩ Rewrite once → Check again → Keep or remove",
          "retry": ""
        }
      ],
      "claims": [
        {
          "source": 1,
          "result": "Supported",
          "reason": "The source identifies self-consistency as a decoding strategy that replaces naive greedy decoding in chain-of-thought prompting.",
          "text": "Self-consistency is a decoding strategy for chain-of-thought prompting that replaces naive greedy decoding.",
          "original": "Self-consistency is a decoding strategy for chain-of-thought prompting that replaces naive greedy decoding [1].",
          "quote": "we propose a new decoding strategy, self-consistency, to replace the naive greedy decoding used in chain-of-thought prompting",
          "detail": "The source identifies self-consistency as a decoding strategy that replaces naive greedy decoding in chain-of-thought prompting.",
          "removed": false
        },
        {
          "source": 1,
          "result": "Supported",
          "reason": "The source describes both sampling diverse reasoning paths and selecting the most consistent answer by marginalizing over them.",
          "text": "It samples a diverse set of reasoning paths, then selects the most consistent answer by marginalizing over those paths.",
          "original": "It samples a diverse set of reasoning paths, then selects the most consistent answer by marginalizing over those paths [1].",
          "quote": "It first samples a diverse set of reasoning paths instead of only taking the greedy one",
          "detail": "The source describes both sampling diverse reasoning paths and selecting the most consistent answer by marginalizing over them.",
          "removed": false
        },
        {
          "source": 1,
          "result": "Supported",
          "reason": "The source states that complex problems typically have multiple reasoning paths leading to a unique correct answer.",
          "text": "The approach is based on the idea that a complex reasoning problem can be solved through multiple different reasoning paths that lead to the same correct answer.",
          "original": "The approach is based on the idea that a complex reasoning problem can be solved through multiple different reasoning paths that lead to the same correct answer [1].",
          "quote": "a complex reasoning problem typically admits multiple different ways of thinking leading to its unique correct answer",
          "detail": "The source states that complex problems typically have multiple reasoning paths leading to a unique correct answer.",
          "removed": false
        }
      ],
      "caption": "Recorded run"
    },
    "partial": {
      "question": "How does dense passage retrieval compare to BM25 for open-domain QA?",
      "answer": "The paper finds that multiple-representation methods are statistically more effective than single-representation methods for MAP and MRR@10, while ANCE is more efficient than ColBERT in response time and memory use [2108.06279v2]. Multiple representations also achieve greater improvements than single representations on queries that are hardest for BM25 [2108.06279v2].\n\nNot covered by the sources:\n- How does dense passage retrieval compare to BM25 for open-domain QA? (Direct comparison of dense passage retrieval with BM25 specifically for open-domain QA)",
      "calls": 7,
      "seconds": 12.33,
      "sources": [
        "https://arxiv.org/abs/2108.06279v2"
      ],
      "workflow": [
        {
          "name": "Plan",
          "description": "The planner kept this question intact. It needed a direct comparison on open-domain QA.",
          "path": "Question → Planner → Subquestions",
          "retry": ""
        },
        {
          "name": "Search",
          "description": "The search agent queried arXiv. It retrieved an abstract comparing single and multiple representations.",
          "path": "Parallel search   ·   arXiv + Web → Shared sources",
          "retry": ""
        },
        {
          "name": "Check evidence",
          "description": "The abstract did not settle the QA comparison. A second search added “benchmark results” to the query.",
          "path": "Evidence missing? ↩ Refine the query and search once more",
          "retry": "Search again"
        },
        {
          "name": "Write",
          "description": "The writer drafted three claims. The writer and checker now use one source list so the same citation points to the same paper.",
          "path": "Supported evidence → Draft → Numbered citations",
          "retry": ""
        },
        {
          "name": "Verify",
          "description": "After one rewrite, the abstract still did not support a claim about what the full paper omitted. The checker removed it and returned a partial answer.",
          "path": "Unsupported claim? ↩ Rewrite once → Check again → Keep or remove",
          "retry": "Rewrite once"
        }
      ],
      "claims": [
        {
          "source": 1,
          "result": "Supported",
          "reason": "The abstract reports lower memory use and faster responses for ANCE.",
          "text": "ANCE uses less memory and responds faster than ColBERT.",
          "original": "The paper finds that multiple-representation methods are statistically more effective than single-representation methods for MAP and MRR@10, while ANCE is more efficient than ColBERT in response time and memory use [1].",
          "quote": "ANCE is more efficient than ColBERT in terms of response time and memory usage",
          "detail": "The source directly supports both comparisons and the stated measures.",
          "removed": false
        },
        {
          "source": 1,
          "result": "Supported",
          "reason": "The abstract explicitly compares the two methods on BM25’s hardest queries.",
          "text": "On BM25’s hardest queries, multiple representations improve more than single ones.",
          "original": "Multiple representations also achieve greater improvements than single representations on queries that are hardest for BM25 [1].",
          "quote": "multiple representations obtain better improvements than single representations for queries that are the hardest for BM25",
          "detail": "The source directly states this comparison for queries hardest for BM25.",
          "removed": false
        },
        {
          "source": 1,
          "result": "Not supported",
          "reason": "The abstract doesn’t mention this comparison. That alone can’t tell us what’s missing from the full paper.",
          "text": "The paper leaves out a direct comparison for open-domain QA.",
          "original": "The paper compares dense retrieval approaches with a BM25 baseline but does not report a direct comparison specifically for open-domain QA [1].",
          "quote": "a direct study on their comparative effectiveness, noting situations where each method under/over performs w.r.t. each other, and w.r.t. a BM25 baseline",
          "detail": "The source describes comparisons with BM25 but does not say that it omits a direct comparison specifically for open-domain QA.",
          "removed": true
        }
      ],
      "caption": "Recorded run · abridged"
    },
    "none": {
      "question": "What are the context window and API price of GPT-6 Luna, and how many GPUs was it trained on?",
      "answer": "GPT-6 Luna has a context window of 1,050,000 tokens [https://www.modellix.ai/blog/gpt-luna] [https://abhimanyubhagwati.github.io/modeldex/models/openai/gpt-6-luna] [https://aibench.shravyaworld.org/models/gpt-6-luna]. Its API price is $0.10 per million input tokens and $0.50 per million output tokens [https://www.modellix.ai/blog/gpt-luna] [https://abhimanyubhagwati.github.io/modeldex/models/openai/gpt-6-luna] [https://aibench.shravyaworld.org/models/gpt-6-luna].\n\nNot covered by the sources:\n- What are the context window, API price, and number of GPUs used to train GPT-6 Luna? (Number of GPUs used to train GPT-6 Luna)",
      "calls": 6,
      "seconds": 18.12,
      "sources": [
        "https://www.modellix.ai/blog/gpt-luna",
        "https://abhimanyubhagwati.github.io/modeldex/models/openai/gpt-6-luna",
        "https://aibench.shravyaworld.org/models/gpt-6-luna"
      ],
      "workflow": [
        {
          "name": "Plan",
          "description": "The planner kept the context window, the price and the number of GPUs in one question.",
          "path": "Question → Planner → Subquestions",
          "retry": ""
        },
        {
          "name": "Search",
          "description": "The search agent queried the web, not arXiv.",
          "path": "Parallel search   ·   arXiv + Web → Shared sources",
          "retry": ""
        },
        {
          "name": "Check evidence",
          "description": "The sources gave the context window and the price, but not the number of GPUs. A second web search did not find it.",
          "path": "Evidence missing? ↩ Refine the query and search once more",
          "retry": "Search again"
        },
        {
          "name": "Write",
          "description": "The writer drafted two sentences, about the context window and the price. Both cite three web pages.",
          "path": "Supported evidence → Draft → Numbered citations",
          "retry": ""
        },
        {
          "name": "Verify",
          "description": "The checker found supporting text for both sentences. The app returned a partial answer and named the missing part.",
          "path": "Unsupported claim? ↩ Rewrite once → Check again → Keep or remove",
          "retry": ""
        }
      ],
      "claims": [
        {
          "source": 3,
          "result": "Supported",
          "reason": "All cited sources state that GPT-6 Luna has a 1,050,000-token context window.",
          "text": "GPT-6 Luna has a context window of 1,050,000 tokens.",
          "original": "GPT-6 Luna has a context window of 1,050,000 tokens [1] [2] [3].",
          "quote": "GPT-6 Luna has a context window of 1,050,000 tokens",
          "detail": "All cited sources state that GPT-6 Luna has a 1,050,000-token context window.",
          "removed": false
        },
        {
          "source": 3,
          "result": "Supported",
          "reason": "The sources give the stated API input and output prices.",
          "text": "Its API price is $0.10 per million input tokens and $0.50 per million output tokens.",
          "original": "Its API price is $0.10 per million input tokens and $0.50 per million output tokens [1] [2] [3].",
          "quote": "$0.10 per million input tokens and $0.50 per million output tokens",
          "detail": "The sources give the stated API input and output prices.",
          "removed": false
        }
      ],
      "caption": "Recorded on 2026-12-28 · Prices can change",
      "missing": "Number of GPUs used to train GPT-6 Luna"
    }
  }
};
