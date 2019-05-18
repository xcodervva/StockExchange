export default function({ route, redirect }) {
  if (route.fullPath === '/' || route.matched.length === 0) {
    return redirect('/budgets');
  }
}
