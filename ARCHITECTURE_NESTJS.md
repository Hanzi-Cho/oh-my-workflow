# Architecture: Oh-My-Workflow + NestJS (Structured Backend)

## 1. 개요
LangGraph 기반의 에이전트 워크플로우를 체계적으로 관리하기 위해 **NestJS** 프레임워크를 도입합니다. 데코레이터 분석과 의존성 주입(DI)을 통해 복잡한 에이전트 로직을 모듈형으로 관리합니다.

## 2. 모듈 구조
- **WorkflowModule**: 워크플로우 엔진(LangGraph) 연동 및 실행.
- **AgentModule**: 개별 에이전트(LLM) 정의 및 도구(Tools) 관리.
- **StateModule**: 워크플로우 진행 상태의 영속성(Persistence) 관리.

## 3. 학습 포인트 (Study Notes)
### A. 의존성 주입 (Dependency Injection)
에이전트 인스턴스를 싱글톤으로 관리하여 리소스를 절약하고 테스트 용이성을 확보합니다.
```typescript
@Injectable()
export class AgentService {
  constructor(private readonly llm: ChatOpenAI) {}
  
  async invokeAgent(input: string) {
    return this.llm.invoke(input);
  }
}
```

### B. 미들웨어 & 가드 (Middleware & Guards)
워크플로우 실행 전 API 키 검증이나 사용량 제한(Rate Limiting)을 서버 레벨에서 처리하는 패턴을 학습합니다.

## 4. API 엔드포인트 예시
- `POST /workflows/run`: 새로운 워크플로우 인스턴스 시작.
- `GET /workflows/:id/status`: 실시간 진행 상태 조회.
