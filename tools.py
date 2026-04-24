from langchain_community.tools import WikipediaQueryRun, DuckDuckGoSearchRun
from langchain_community.utilities import WikipediaAPIWrapper
from langchain_core.tools import Tool
from langchain_classic.memory import ConversationBufferMemory

search = DuckDuckGoSearchRun()
search_tool = Tool(
    name="duck duck go search",
    func=search.run,
    description="Search the web for information",
)

memory = ConversationBufferMemory(
    memory_key="chat_history",
    return_messages=True
)

wikipedia = WikipediaAPIWrapper(top_k_results=2, doc_content_chars_max=100)
wiki_tool = WikipediaQueryRun(api_wrapper=wikipedia)