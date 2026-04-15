import { View, Text, Image, TouchableOpacity } from "react-native";

export default function SplashScreen() {
    return (
        <View style={{ 
            flex: 1, 
            backgroundColor: "#F9F9F7", 
            justifyContent: "space-between", 
            alignItems: "center",
            paddingVertical: 60
        }}>

            {/* Título */}
            <Text style={{ 
                fontSize: 26, 
                color: "#4A5D23", 
                fontWeight: "bold" 
            }}>
                Jardim Secreto
            </Text>

            {/* Logo */}
            <Image 
                source={require("../../assets/logo.jpg")}
                style={{ width: 150, height: 150 }}
            />

            {/* Frase */}
            <Text style={{ 
                fontSize: 16, 
                color: "#4A5D23",
                textAlign: "center",
                paddingHorizontal: 20
            }}>
                Onde a natureza nunca teve pequenos negócios
            </Text>

            {/* Botão */}
            <TouchableOpacity style={{ 
                backgroundColor: "#C1865A", 
                padding: 15, 
                borderRadius: 10,
                width: "80%",
                alignItems: "center"
            }}>
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                    Acessar
                </Text>
            </TouchableOpacity>

        </View>
    )
}