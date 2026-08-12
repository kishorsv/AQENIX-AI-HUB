export interface KnowledgeDocument {
  id: string;
  title: string;
  content: string;
  type: string;
  createdAt: string;
}

export interface ChunkEmbedding {
  id: string;
  docId: string;
  docTitle: string;
  text: string;
  tokens: string[];
}

/**
 * Basic TF-IDF / Term Frequency Vector Search Engine for RAG Knowledge Bases
 */
export class VectorKnowledgeStore {
  private chunks: ChunkEmbedding[] = [];

  public indexDocument(doc: KnowledgeDocument) {
    // Split document into 200-word chunks
    const words = doc.content.split(/\s+/);
    const chunkSize = 80;
    
    for (let i = 0; i < words.length; i += chunkSize) {
      const chunkText = words.slice(i, i + chunkSize).join(" ");
      if (chunkText.trim().length === 0) continue;

      const tokens = chunkText
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter((t) => t.length > 2);

      this.chunks.push({
        id: `chunk_${doc.id}_${i}`,
        docId: doc.id,
        docTitle: doc.title,
        text: chunkText,
        tokens,
      });
    }
  }

  public search(query: string, topK: number = 3): { text: string; docTitle: string; score: number }[] {
    const queryTokens = query
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(/\s+/)
      .filter((t) => t.length > 2);

    if (queryTokens.length === 0) return [];

    const scored = this.chunks.map((chunk) => {
      let matches = 0;
      queryTokens.forEach((qt) => {
        if (chunk.tokens.includes(qt)) matches += 1;
      });
      const score = matches / (queryTokens.length + Math.log(chunk.tokens.length + 1));
      return {
        text: chunk.text,
        docTitle: chunk.docTitle,
        score,
      };
    });

    return scored
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }

  public getChunkCount(): number {
    return this.chunks.length;
  }
}

export const globalVectorStore = new VectorKnowledgeStore();
