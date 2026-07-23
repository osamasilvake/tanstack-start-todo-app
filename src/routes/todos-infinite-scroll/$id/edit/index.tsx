import { createFileRoute } from '@tanstack/react-router';
import EditTodo from '@/screens/todos-infinite-scroll/components/EditTodo';
import { getTodo } from '@/screens/todos-infinite-scroll/api/server-functions';
// import { ROUTES } from '@/config/routes';
import { routeParamsSchema } from '@/config/validation';

const EditTodoRoute = () => {
	const todo = Route.useLoaderData();
	console.log('todo edit', todo);

	return <EditTodo todo={todo} />;
};

export const Route = createFileRoute('/todos-infinite-scroll/$id/edit/')({
	component: EditTodoRoute,
	// laoder: a function that fetch data before the compoent renders
	loader: ({ params }) => {
		const validatedParams = routeParamsSchema.parse({ id: params.id });
		return getTodo({ data: { id: validatedParams.id } });
	}
});
