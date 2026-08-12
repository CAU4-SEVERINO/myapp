import { Image, StyleSheet, Text, View, ScrollView, KeyboardAvoidingView, Platform} from "react-native"
import { Link } from "expo-router"; 
import { SafeAreaView } from "react-native-safe-area-context";
import { Input } from "../components/Input";
import { Button } from "../components/button";
import { useState } from "react"
import { Alert } from "react-native";

export default function SignIn(){

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [ confirmPassword, setConfirmPassword] = useState("")


    function handleSigIn(){
        if(password != confirmPassword){
            Alert.alert("As senhas estão diferentes")
            return
        }

        if (!email.trim() || !password.trim() || !name.trim()){
            Alert.alert("Preencha todos os campos para continuar")
            return
        }
        Alert.alert("CADASTRO REALIZADO COM SUCESSO!")
    }

    return(
        <SafeAreaView  style={{flex: 1}}>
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
                        source={require('@/src/assets/img2.png')}
                        style={styles.img}
                        />
                        <Text style={styles.title}>Cadastrar</Text>
                        <Text style={styles.subtitle}>Crie sua conta para acessar</Text>
                        <View style={styles.form}>
                            <Input placeholder="Nome" onChangeText={setName} />
                            <Input placeholder="Email" keyboardType="email-address" onChangeText={setEmail}/>
                            <Input placeholder="Senha" secureTextEntry onChangeText={setPassword}/>
                            <Input placeholder="Confirmar Senha" secureTextEntry onChangeText={setConfirmPassword}/>
                            <Button label="Cadastrar" onPress={handleSigIn}/>
                        </View>
                        <Text style={styles.footerText}>Já tem conta? {" "}
                            <Link style={styles.footerLink}
                            href="/">Entre aqui</Link></Text>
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
         marginTop: 10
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