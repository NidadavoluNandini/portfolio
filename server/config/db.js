import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI
    if (!uri) {
      console.warn('MONGODB_URI not set, starting API without database persistence')
      return false
    }
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    console.log('MongoDB connected')
    return true
  } catch (err) {
    console.error('MongoDB connection error:', err.message)
    console.warn('Continuing without MongoDB so the app can run locally')
    return false
  }
}

export default connectDB
