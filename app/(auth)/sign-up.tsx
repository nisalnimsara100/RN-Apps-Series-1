import { View, Text } from 'react-native'
import { Link } from 'expo-router'

const SignUp = () => {
  return (
    <View>
      <Text>sign-up</Text>
      <Link href="/(auth)/sign-in" className="text-blue-500">
        Already have an account? Sign in
      </Link>
    </View>
  )
}

export default SignUp 