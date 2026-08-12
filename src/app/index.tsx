import { Image, StyleSheet, Text, View, ScrollView, KeyboardAvoidingView, Platform} from "react-native"
import { Link } from "expo-router"; 
import { SafeAreaView } from "react-native-safe-area-context";
import { Input } from "../components/Input";
import { Button } from "../components/button";
import { Alert } from "react-native";
import { useState } from "react"

export default function App(){

 


    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleSigIn(){

    if (!email.trim() || !password.trim()){
        Alert.alert("Preencha e-mail e senha para entrar")
        return
    }

    Alert.alert("Bem Vindo!", `Login realizado com ${email}`)


}


   return(
        <SafeAreaView style={{flex: 1}}>
            <KeyboardAvoidingView
            style={{flex:1}}
            behavior={Platform.select({ios: "padding", android:"height"})}
            >
                <ScrollView
                contentContainerStyle={{flexGrow:1}}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                >
                    <View style={styles.container}>
                        <Image
                        source={require('@/src/assets/img1.png')}
                        style={styles.img}
                        />
                        <Text style={styles.title}>Entrar</Text>
                        <Text style={styles.subtitle}>Acesse sua conta com e-mail e senha</Text>
                        <View style={styles.form}>
                            <Input placeholder="Email" keyboardType="email-address" onChangeText={setEmail}/>
                            <Input placeholder="Senha" secureTextEntry
                            onChangeText={setPassword}/>
                            <Button 
                            label="Entrar"
                            onPress={handleSigIn}
                            />
                        </View>
                        <Text style={styles.footerText}>Não tem conta? <Link
                        style={styles.footerLink}
                        href="/signin">Cadastre-se aqui.</Link></Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
  )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 32,
        backgroundColor: "#fdfdfd"
    },
    img: {
        width: "100%",
        height: 330,
        marginTop: 64,
        resizeMode: "contain"
    },
    title: {
        fontSize: 32,
         fontWeight: 900,
         marginTop: 30
    },
    subtitle: {
        fontSize: 16,

    },
    form: {
        marginTop: 24,
        gap: 12
    },
    footerText: {
        textAlign: "left",
        marginTop: 6,
        color: "#4e4e4f"
    },
    footerLink: {
        color: "blue",
        fontWeight: 700
    }
})