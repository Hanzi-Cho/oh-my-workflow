# RESTful API Guide: oh-my-workflow (NestJS)

이 문서는 워크플로우 엔진인 `oh-my-workflow`에 적용할 RESTful API 설계 원칙과 학습 포인트를 정리합니다.

## 1. 리소스 설계 (URI)
REST의 핵심은 URI(Uniform Resource Identifier)가 행위(Action)가 아닌 **자원(Resource)**을 나타내야 한다는 점입니다.

| Method | URI | 설명 |
| :--- | :--- | :--- |
| `GET` | `/workflows` | 전체 워크플로우 리스트 조회 |
| `POST` | `/workflows` | 새로운 워크플로우 생성 (에이전트 시작) |
| `GET` | `/workflows/:id` | 특정 워크플로우의 상세 상태 조회 |
| `PATCH` | `/workflows/:id` | 진행 중인 워크플로우 상태 수정 (사용자 응답 등) |
| `DELETE` | `/workflows/:id` | 워크플로우 중단 및 리소스 삭제 |

## 2. 응답 규약 (Consistency)
모든 API 응답은 일관된 구조를 가져야 합니다. NestJS의 `Interceptor`와 `Exception Filter`를 사용하여 이를 구현합니다.

```json
{
  "success": true,
  "data": { "id": "uuid", "status": "running" },
  "timestamp": "2026-04-11T..."
}
```

## 3. 학습 포인트 (Study Notes)
### A. 데이터 전송 객체 (DTO)
NestJS에서 `class-validator`를 사용하여 입력 데이터의 형식을 강제하는 법을 배웁니다.
```typescript
export class CreateWorkflowDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsArray()
  agents: string[];
}
```

### B. 상태 코드의 의미
- **201 Created**: 성공적으로 워크플로우가 생성됨.
- **202 Accepted**: 실행 요청이 수락되었으나 완료되지는 않음 (비동기 처리 시).
- **404 Not Found**: 존재하지 않는 ID의 워크플로우 요청 시.
