import { View, Text } from 'react-native'
import { Link } from 'expo-router'

const SignIn  = () => {
  return (
    <View>
      <Text>sign-in</Text>
      <Link href="/(auth)/sign-up" className="text-blue-500">
        Create an account
      </Link>
    </View>
  )
}

export default SignIn