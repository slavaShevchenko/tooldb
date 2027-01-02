import type { ToolContent } from '~/types/toolContent'

export const powerbiContent: ToolContent = {
  overview: `A sales lead replacing a weekly workbook can begin with one report that matches the original totals. Document how blank dates, canceled orders and currencies are handled. An automatic refresh will repeat an incorrect calculation just as reliably as a correct one.

## How Power BI works

Power BI's data model supports relationships between tables, calculated columns, measures using DAX, and hierarchies. Users create reports with multiple visualizations, slicers, and interactive elements. Clicking elements filters other visualizations, enabling drill-down exploration. Dashboards pin visualizations from multiple reports into unified views. Dashboards serve executives and managers needing quick business pulse checks without diving into detailed reports.

Microsoft's Copilot enables asking questions about data in natural language and receiving visualizations and insights automatically. Users type "Show me sales by region last quarter" and Copilot generates appropriate visualizations. Reports publish from Power BI Desktop to Power BI Service for sharing with colleagues.

Power BI connects to Azure Synapse Analytics, Azure Data Lake, Azure Machine Learning, and other Azure services. Different users see different data subsets from the same report based on their permissions. Power BI Desktop runs only on Windows, requiring Mac users to run virtual machines or use the web service.

Teams benefit from DAX training to maximize Power BI's modeling capabilities.`,
  sources: [
    { label: 'Power BI website', url: 'https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi' },
  ],
}
