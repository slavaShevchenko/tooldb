import type { ToolContent } from '~/types/toolContent'

export const mongodbatlasContent: ToolContent = {
  overview: `A product catalog with very different attributes for shoes and furniture is a useful modeling exercise. Keep the fields used for filtering consistent across categories. Storing flexible records is convenient until one department records dimensions as text and another uses numbers.

## How MongoDB Atlas works

Organizations avoid hiring dedicated DBAs or training developers on database administration. The document database model provides schema flexibility that relational databases can't match. MongoDB stores data as JSON-like documents with dynamic schemas — different documents in the same collection can have different fields. Developers modify data structures without database migrations, enabling faster application evolution.

Data replicates across regions automatically, placing information physically close to users for minimal latency. A user in Singapore accesses data from Singapore nodes while a user in London accesses London nodes. Atlas Search brings full-text search directly into MongoDB. Rather than deploying separate search engines like Elasticsearch, developers execute text searches within their database queries. Search indexes, relevance ranking, synonyms, and language analysis work through familiar MongoDB query syntax.

Modern AI applications use embeddings — vector representations of text, images, or other content — for semantic similarity search, recommendation systems, and RAG (Retrieval-Augmented Generation). Atlas Vector Search indexes and queries these vectors efficiently using algorithms like HNSW. Developers build AI features using their existing database rather than separate vector databases like Pinecone or Weaviate.

The multi-cloud deployment spans AWS, Google Cloud, and Azure. Organizations choose their preferred cloud provider or distribute across multiple providers for redundancy. Atlas manages consistent experience across clouds, handling provider-specific details while providing unified MongoDB access.

## Atlas Search

Atlas Data Federation queries data stored in Atlas clusters, S3 buckets, and online archives through unified MongoDB queries. Network isolation through VPC peering and private endpoints prevents public internet exposure. Realm (now Atlas Device SDKs) provides mobile and edge synchronization. Applications on mobile devices and edge locations synchronize data with Atlas automatically, handling offline operation, conflict resolution, and delta synchronization.

MongoDB's query API supports complex filtering, transformations, aggregations, and analytics through expressive syntax. Teams must evaluate whether MongoDB's document model suits their data access patterns. The query capabilities, while powerful, differ from SQL. Complex analytical queries that are trivial in SQL may require more verbose MongoDB syntax.

As AI applications increasingly rely on vector search and semantic similarity, Atlas's integrated approach positions it as the database platform for the next generation of intelligent applications.`,
  sources: [
    { label: 'MongoDB Atlas website', url: 'https://mongodb.com/atlas' },
  ],
}
