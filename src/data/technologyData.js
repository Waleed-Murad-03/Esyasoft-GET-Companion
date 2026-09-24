import {
  Zap, MonitorSmartphone, Code2, Network, MessagesSquare, Database, BarChart3, Layers, ShieldCheck, Activity,
} from 'lucide-react'

/** Bands used to organise the technology landscape from user-facing to operations. */
export const technologyLayers = [
  { id: 'apps', label: 'Applications & Experience' },
  { id: 'platform', label: 'Platform & Integration' },
  { id: 'data', label: 'Data' },
  { id: 'ops', label: 'Operations' },
]

export const technologyCategories = [
  {
    id: 'energy-apps',
    layer: 'apps',
    title: 'Energy Applications',
    icon: Zap,
    items: ['Meter Data Management', 'Energy Audit', 'Asset Health', 'Power Quality', 'Load Analytics'],
  },
  { id: 'ux', layer: 'apps', title: 'User Experience', icon: MonitorSmartphone, items: ['Blazor', 'React'] },
  {
    id: 'services',
    layer: 'platform',
    title: 'Applications & Services',
    icon: Code2,
    items: ['C#', '.NET', 'Python', 'REST APIs', 'Background Services', 'Worker Services'],
  },
  {
    id: 'architecture',
    layer: 'platform',
    title: 'Architecture',
    icon: Network,
    items: ['Microservices', 'Actor Model', 'Event-Driven Architecture', 'Distributed Systems'],
  },
  { id: 'messaging', layer: 'platform', title: 'Messaging', icon: MessagesSquare, items: ['RabbitMQ', 'Kafka', 'MQTT'] },
  {
    id: 'operational-db',
    layer: 'data',
    title: 'Operational Databases',
    icon: Database,
    items: ['Microsoft SQL Server', 'PostgreSQL'],
  },
  { id: 'analytical', layer: 'data', title: 'Analytical Data', icon: BarChart3, items: ['ClickHouse'] },
  { id: 'big-data', layer: 'data', title: 'Big Data', icon: Layers, items: ['Hadoop', 'HDFS', 'Spark', 'HBase', 'Airflow'] },
  {
    id: 'data-mgmt',
    layer: 'data',
    title: 'Data Management',
    icon: ShieldCheck,
    items: ['Data Governance', 'Data Quality', 'Data Catalogue', 'Data Mesh'],
  },
  {
    id: 'observability',
    layer: 'ops',
    title: 'Observability',
    icon: Activity,
    items: ['Grafana', 'Prometheus', 'Zabbix', 'ELK', 'Elasticsearch', 'OpenSearch'],
  },
]
