import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { Greeting } from './components/Greeting';
import { UserCard } from './components/UserCard';
import { Card } from './components/Card';
import { ProfileHeader } from './components/ProfileHeader';


export default function App() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(false);

  return (
    <View style={styles.container}>
      {/* <Greeting name='Ahmed'/> */}
      {/* <UserCard name='speedy' role='SE' showDetails={show} /> */}
      {/* <Button title='showDetails' onPress={()=> setShow(!show)}/> */}
      {/* <Text> Count: {count}</Text> */}
      {/* <Button title='Increase' onPress={()=>setCount(c => c + 1)}/> */}
      {/* <Card/> */}
      <ProfileHeader />
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
