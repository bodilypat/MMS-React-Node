/*
 * Business logic for user accounts. The repository and password hasher are
 * injected so this service stays independent of the database and hashing
 * implementation.
 */

class UserService {
    constructor(userRepository, passwordHasher) {
        if (!userRepository) {
            throw new Error('A user repository is required');
        }
        if (!passwordHasher || typeof passwordHasher.hash !== 'function' ||
            typeof passwordHasher.compare !== 'function') {
            throw new Error('A password hasher with hash and compare methods is required');
        }

        this.userRepository = userRepository;
        this.passwordHasher = passwordHasher;
    }

    async createUser(input = {}) {
        const name = this._requiredString(input.name, 'Name');
        const email = this._normalizeEmail(input.email);
        const password = this._validatePassword(input.password);

        if (await this.userRepository.findByEmail(email)) {
            throw this._error('A user with this email already exists', 409);
        }

        const passwordHash = await this.passwordHasher.hash(password);
        const user = await this.userRepository.create({
            name,
            email,
            passwordHash,
            ...(input.role !== undefined ? { role: input.role } : {}),
        });

        return this._publicUser(user);
    }

    async getUserById(id) {
        this._requiredString(id, 'User ID');
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw this._error('User not found', 404);
        }
        return this._publicUser(user);
    }

    async listUsers(options = {}) {
        const users = await this.userRepository.findAll(options);
        return users.map((user) => this._publicUser(user));
    }

    async updateUser(id, changes = {}) {
        this._requiredString(id, 'User ID');
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw this._error('User not found', 404);
        }

        const updates = {};
        if (changes.name !== undefined) {
            updates.name = this._requiredString(changes.name, 'Name');
        }
        if (changes.email !== undefined) {
            const email = this._normalizeEmail(changes.email);
            const duplicate = await this.userRepository.findByEmail(email);
            if (duplicate && String(duplicate.id) !== String(id)) {
                throw this._error('A user with this email already exists', 409);
            }
            updates.email = email;
        }
        if (changes.password !== undefined) {
            updates.passwordHash = await this.passwordHasher.hash(
                this._validatePassword(changes.password)
            );
        }
        if (changes.role !== undefined) {
            updates.role = changes.role;
        }

        const user = await this.userRepository.update(id, updates);
        return this._publicUser(user);
    }

    async deleteUser(id) {
        this._requiredString(id, 'User ID');
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw this._error('User not found', 404);
        }
        await this.userRepository.delete(id);
    }

    async authenticate(emailInput, passwordInput) {
        const email = this._normalizeEmail(emailInput);
        if (typeof passwordInput !== 'string' || passwordInput.length === 0) {
            throw this._error('Email or password is invalid', 401);
        }

        const user = await this.userRepository.findByEmail(email);
        const passwordMatches = user && user.passwordHash
            ? await this.passwordHasher.compare(passwordInput, user.passwordHash)
            : false;
        if (!passwordMatches) {
            throw this._error('Email or password is invalid', 401);
        }

        return this._publicUser(user);
    }

    _normalizeEmail(value) {
        const email = this._requiredString(value, 'Email').toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            throw this._error('A valid email is required', 400);
        }
        return email;
    }

    _validatePassword(value) {
        if (typeof value !== 'string' || value.length < 8) {
            throw this._error('Password must be at least 8 characters long', 400);
        }
        return value;
    }

    _requiredString(value, label) {
        if (typeof value !== 'string' || value.trim().length === 0) {
            throw this._error(`${label} is required`, 400);
        }
        return value.trim();
    }

    _publicUser(user) {
        if (!user) return user;
        const { password, passwordHash, ...safeUser } = user;
        return safeUser;
    }

    _error(message, statusCode) {
        const error = new Error(message);
        error.statusCode = statusCode;
        return error;
    }
}

module.exports = UserService;
