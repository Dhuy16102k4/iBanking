
const User = require('@models/users')
const Token = require('@models/tokens')
const Payment = require('@models/payments')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const JWT_SECRET = process.env.JWT_SECRET || 'secret123'
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'refresh123'

const generateAccessToken = (user) => {
    return jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, { expiresIn: '15m' })
}

const generateRefreshToken = (user) => {
    return jwt.sign({ id: user._id, username: user.username }, JWT_REFRESH_SECRET, { expiresIn: '7d' })
}


class UserController {
    async register(req, res) {
        try {
            console.log('Body received:', req.body)
            const { username, password, fullName, phone, email } = req.body
            if (!username || !password || !fullName || !phone || !email) return res.status(400).json({ message: 'All fields are required' })

            const existingUser = await User.findOne({ $or: [{ username }, { email }] })
            if (existingUser) return res.status(400).json({ message: 'Username or email already exists' })

            const hashedPassword = await bcrypt.hash(password, 10)

            const newUser = new User({
                username,
                password: hashedPassword,
                fullName,
                phone,
                email
            })
            await newUser.save()
            res.status(201).json({ message: 'User registered successfully' })
        } catch (error) {
            console.error('Registration error:', error)
            res.status(500).json({ message: 'Server error' })
        }
    }
    async login(req, res) {
        try {
            const { username, password } = req.body
            if (!username || !password) return res.status(400).json({ message: 'Username and password are required' })

            const user = await User.findOne({ username })
            if (!user) return res.status(400).json({ message: 'Invalid username or password' })
                
            const isMatch = await bcrypt.compare(password, user.password)
            if (!isMatch) return res.status(400).json({ message: 'Invalid username or password' })

            const accessToken = generateAccessToken(user)
            const refreshToken = generateRefreshToken(user)

           await Token.findOneAndUpdate(
                { user: user._id },
                { refreshToken, createdAt: new Date() },
                { upsert: true, new: true } // 🔹 nếu chưa có thì tạo mới
            )
            res.json({
                accessToken,
                refreshToken,
                message: 'Login successful'
            })

        } catch (error) {
            console.error('Login error:', error)
            res.status(500).json({ message: 'Server error' })
        }
    }

    async refreshToken(req, res) {
        const { refreshToken } = req.body
        if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' })

        try {
            const storedToken = await Token.findOne({ refreshToken })
            if (!storedToken) return res.status(403).json({ message: 'Invalid refresh token' })

            jwt.verify(refreshToken, JWT_REFRESH_SECRET, (err, user) => {
                if (err) return res.status(403).json({ message: 'Invalid refresh token' })
                const accessToken = generateAccessToken(user)
                res.json({ accessToken })
            })
        } catch (error) {
            res.status(500).json({ message: 'Server error', error: error.message })
        }
    }
    async logout(req, res) {  
        try {
            const { refreshToken } = req.body
            await Token.deleteOne({ refreshToken })
            res.json({ message: 'Logged out successfully' })
        }catch (error) {
                res.status(500).json({ message: 'Server error', error: error.message })
            }
        }
    async getBalance(req, res) {
        try {
            const userId = req.user.id
            const user = await User.findById(userId)
            if (!user) return res.status(404).json({ message: 'User not found' })  
            res.json({ balance: user.getBalance() })
        } catch (error) {
            console.error('Get balance error:', error)
            res.status(500).json({ message: 'Server error' })
        }   
    } 
    async getProfile(req, res) {
        try {
            const user = await User.findById(req.user.id)
            if (!user) return res.status(404).json({ message: 'User not found' })

            const history = await Payment.find({ userId: user._id })

            res.json({
                id: user._id,
                fullName: user.fullName,
                phone: user.phone,
                email: user.email,
                balance: user.balance.toString(),
                history
            })

        }catch (error) {
                console.error('Get profile error:', error)
                res.status(500).json({ message: 'Server error' })
            }
    }

}
module.exports = new UserController();
