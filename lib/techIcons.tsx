import type { CSSProperties } from "react";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs, SiNestjs,
  SiDjango, SiPython, SiPostgresql, SiMysql, SiMongodb, SiRedis, SiPrisma,
  SiDocker, SiNginx, SiGithubactions, SiJenkins,
  SiTailwindcss, SiCss, SiHtml5, SiSass, SiBootstrap, SiAngular,
  SiRedux, SiGraphql, SiApachekafka, SiStripe, SiTwilio, SiSwagger,
  SiSalesforce, SiPaypal, SiGit, SiGithub,
  SiCoursera, SiUdemy, SiExpress,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import type { IconType } from "react-icons";

export const techIconMap: Record<string, { icon: IconType; color: string }> = {
  // Languages
  "JavaScript": { icon: SiJavascript, color: "#F7DF1E" },
  "JavaScript (ES6+)": { icon: SiJavascript, color: "#F7DF1E" },
  "TypeScript": { icon: SiTypescript, color: "#3178C6" },
  "Python": { icon: SiPython, color: "#3776AB" },
  "Java": { icon: FaJava, color: "#ED8B00" },
  "SQL": { icon: SiPostgresql, color: "#336791" },

  // Frontend
  "React.js": { icon: SiReact, color: "#61DAFB" },
  "React": { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#E8EDF5" },
  "Next.js 16": { icon: SiNextdotjs, color: "#E8EDF5" },
  "Angular": { icon: SiAngular, color: "#DD0031" },
  "Redux": { icon: SiRedux, color: "#764ABC" },
  "RTK Query": { icon: SiRedux, color: "#764ABC" },
  "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
  "Redux / Zustand / RTK": { icon: SiRedux, color: "#764ABC" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Tailwind / CSS3 / Sass": { icon: SiTailwindcss, color: "#06B6D4" },
  "Tailwind": { icon: SiTailwindcss, color: "#06B6D4" },
  "HTML5": { icon: SiHtml5, color: "#E34C26" },
  "CSS3": { icon: SiCss, color: "#264DE4" },
  "Sass": { icon: SiSass, color: "#CC6699" },
  "Bootstrap": { icon: SiBootstrap, color: "#7952B3" },

  // Backend
  "Node.js": { icon: SiNodedotjs, color: "#68A063" },
  "Express.js": { icon: SiExpress, color: "#E8EDF5" },
  "Node.js / NestJS": { icon: SiNestjs, color: "#E0234E" },
  "NestJS": { icon: SiNestjs, color: "#E0234E" },
  "Django REST": { icon: SiDjango, color: "#44B78B" },
  "Django REST Framework": { icon: SiDjango, color: "#44B78B" },
  "Django": { icon: SiDjango, color: "#44B78B" },
  "GraphQL": { icon: SiGraphql, color: "#E535AB" },
  "GraphQL / REST APIs": { icon: SiGraphql, color: "#E535AB" },
  "Apache Kafka": { icon: SiApachekafka, color: "#231F20" },
  "Apache Kafka / BullMQ": { icon: SiApachekafka, color: "#231F20" },
  "BullMQ": { icon: SiNodedotjs, color: "#E8C97A" },
  "Celery": { icon: SiPython, color: "#ACD93E" },
  "Stripe": { icon: SiStripe, color: "#635BFF" },
  "Twilio Video": { icon: SiTwilio, color: "#F22F46" },
  "Twilio Sync": { icon: SiTwilio, color: "#F22F46" },
  "Twilio": { icon: SiTwilio, color: "#F22F46" },
  "Swagger": { icon: SiSwagger, color: "#85EA2D" },

  // Databases
  "PostgreSQL": { icon: SiPostgresql, color: "#336791" },
  "MySQL": { icon: SiMysql, color: "#4479A1" },
  "MongoDB": { icon: SiMongodb, color: "#47A248" },
  "MongoDB (Mongoose)": { icon: SiMongodb, color: "#47A248" },
  "Redis": { icon: SiRedis, color: "#DC382D" },
  "Prisma": { icon: SiPrisma, color: "#5A67D8" },
  "Prisma ORM": { icon: SiPrisma, color: "#5A67D8" },
  "PostgreSQL / MongoDB / Redis": { icon: SiPostgresql, color: "#336791" },
  "Sequelize": { icon: SiNodedotjs, color: "#52B0E7" },

  // DevOps / Cloud
  "Docker": { icon: SiDocker, color: "#0DB7ED" },
  "Docker / Docker Compose": { icon: SiDocker, color: "#0DB7ED" },
  "NGINX": { icon: SiNginx, color: "#009900" },
  "NGINX / GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  "Jenkins": { icon: SiJenkins, color: "#D24939" },
  "AWS S3": { icon: FaAws, color: "#FF9900" },
  "AWS EC2": { icon: FaAws, color: "#FF9900" },
  "AWS Lambda": { icon: FaAws, color: "#FF9900" },
  "AWS RDS": { icon: FaAws, color: "#FF9900" },
  "AWS Cognito": { icon: FaAws, color: "#FF9900" },
  "AWS SES": { icon: FaAws, color: "#FF9900" },
  "AWS ECS": { icon: FaAws, color: "#FF9900" },
  "AWS (EC2, ECS, Lambda, RDS)": { icon: FaAws, color: "#FF9900" },
  "ECS": { icon: FaAws, color: "#FF9900" },
  "Route53": { icon: FaAws, color: "#FF9900" },
  "Cognito": { icon: FaAws, color: "#FF9900" },
  "AWS": { icon: FaAws, color: "#FF9900" },

  // Others
  "MuleSoft": { icon: SiSalesforce, color: "#00A1E0" },
  "Zoho CRM": { icon: SiSalesforce, color: "#E42527" },
  "Salesforce": { icon: SiSalesforce, color: "#00A1E0" },
  "PayPal API": { icon: SiPaypal, color: "#003087" },
  "SSLCommerz": { icon: SiStripe, color: "#00B050" },
  "Git": { icon: SiGit, color: "#F05032" },
  "GitHub": { icon: SiGithub, color: "#E8EDF5" },
  "JWT": { icon: SiNodedotjs, color: "#C9A84C" },
  "RBAC": { icon: SiNodedotjs, color: "#C9A84C" },
  "Excel API": { icon: SiNodedotjs, color: "#217346" },
  "JSP": { icon: FaJava, color: "#ED8B00" },
  "Servlet": { icon: FaJava, color: "#ED8B00" },
  "Microservices": { icon: SiDocker, color: "#00D4FF" },
  "OAuth2": { icon: SiNodedotjs, color: "#C9A84C" },
};

export function getTechIcon(name: string): { icon: IconType | null; color: string } {
  return (techIconMap[name] as { icon: IconType; color: string } | undefined) ?? { icon: null, color: "#7A8A9E" };
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "120, 138, 158";
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}

export function TechBadge({
  name,
  iconSize = 11,
  style,
}: {
  name: string;
  iconSize?: number;
  style?: CSSProperties;
}) {
  const { icon: Icon, color } = getTechIcon(name);
  const rgb = hexToRgb(color);
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        padding: "3px 8px",
        border: `1px solid rgba(${rgb}, 0.28)`,
        borderRadius: "4px",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.58rem",
        color: "var(--text-muted)",
        background: `rgba(${rgb}, 0.06)`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {Icon && <Icon size={iconSize} style={{ color, flexShrink: 0 }} />}
      {name}
    </span>
  );
}

export { SiCoursera, SiUdemy, FaAws, SiSalesforce };
