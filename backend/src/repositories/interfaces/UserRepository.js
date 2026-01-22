export class UserRepository {
  async findByUsername(username) {
    throw new Error('findByUsername() must be implemented')
  }

  async findByEmail(email) {
    throw new Error('findByEmail() must be implemented')
  }
}
