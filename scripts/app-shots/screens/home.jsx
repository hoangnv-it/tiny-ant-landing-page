import { setupStudent, studentAt } from './_student'
export async function setup() {
  await setupStudent()
}
export default studentAt('/')
