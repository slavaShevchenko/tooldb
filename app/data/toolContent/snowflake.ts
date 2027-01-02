import type { ToolContent } from '~/types/toolContent'

export const snowflakeContent: ToolContent = {
  overview: `A finance team running morning reports and a data team loading a large file may benefit from separate compute resources. Measure both workloads first. Separating them can reduce contention but also leaves two resources to monitor for unnecessary running time.

## How Snowflake works

Traditional data warehouses coupled storage and compute, forcing organizations to provision for peak workloads even during idle periods. Snowflake separates these concerns — storage scales automatically based on data volume while compute scales independently based on query workload. Organizations pay for storage continuously but compute only when actively running queries, improving cost efficiency.

Snowflake runs natively on AWS, Azure, and Google Cloud Platform with the same interface and capabilities across all three. Organizations choose their preferred cloud provider, distribute workloads across clouds for redundancy, or migrate between clouds without re-architecting.

The data sharing capabilities transform how organizations collaborate. Snowflake's Secure Data Sharing enables sharing live data with partners, customers, and other departments without copying or moving data. The data remains in the provider's account while recipients query it directly.

## Data Warehousing

Warehouses suspended during idle periods incur no compute charges. Organizations configure warehouses to automatically scale out (add clusters) during high concurrency periods and scale in when demand decreases. Teams recover from accidental changes, analyze historical states, and audit data changes without separate backup systems.

Snowflake natively processes JSON, Avro, Parquet, XML, and other semi-structured formats using VARIANT data types and SQL extensions. Organizations load raw JSON data and query nested structures using SQL without ETL transformation. The SQL interface maintains familiarity for data professionals. Snowflake uses standard SQL with extensions for cloud-specific capabilities. Data analysts, engineers, and scientists use familiar SQL skills while benefiting from cloud-native performance and features.

Private connectivity through VPC peering and PrivateLink prevents data traversing public internet. Teams with primarily NoSQL workloads or preferring non-SQL interfaces may find Snowflake less suitable than alternative platforms. As data volumes grow exponentially and analytics workloads become more variable, Snowflake's elastic architecture becomes increasingly valuable to organizations wanting data warehousing without traditional constraints.`,
  sources: [
    { label: 'Snowflake website', url: 'https://docs.snowflake.com/en/user-guide/warehouses' },
  ],
}
