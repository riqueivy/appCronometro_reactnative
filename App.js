import { Component } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

class App extends Component{
  constructor(props){
    super(props)
    this.state= {
      numero: 0,
      textoButao:'iniciar'
    }

    //variavel para iniciar o timer 
    this.timer= null

    this.iniciar=this.iniciar.bind(this)
    this.reiniciar=this.reiniciar.bind(this)

  }



  iniciar = () =>{
    if (this.timer != null){
      //parar o timer
      clearInterval(this.timer);
      this.timer = null
      this.setState({textoButao: this.state.textoButao = 'Retomar'})
    }
    else{
      this.timer = setInterval (() =>{
        //dar continuidade ao timer
        this.setState({numero: this.state.numero + 0.12})
      },100)

      this.setState({textoButao:this.state.textoButao = 'Parar'})


      }
    }
    

  reiniciar = () =>{
    this.setState({numero:this.state.numero = 0})
    this.setState({textoButao:this.state.textoButao = 'Iniciar'})
    clearInterval(this.timer)
    this.timer = null

  }
  render(){
    return(
      <View style={Styles.fundo}>
        <Image source={require('./src/crono.png')} style={Styles.image}/>
        <Text style={Styles.numero}>{this.state.numero.toFixed(1)}</Text>

        <View style={{flexDirection:'row'}}>
          <TouchableOpacity style={Styles.butao} onPress={this.iniciar}>
            <Text> {this.state.textoButao} </Text>
          </TouchableOpacity>

          <TouchableOpacity style={Styles.butao} onPress={this.reiniciar}>
            <Text> reiniciar </Text>
          </TouchableOpacity>
        </View>


      </View>
    )
  }
}

const Styles = StyleSheet.create({
  fundo:{
    flex:1,
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'lightgray'
    
  },

  image:{
    height:250,
    width:250
  },

  butao:{
    flexDirection:'row',
    textAlign:'center',
    backgroundColor:'lightblue',
    padding:8,
    margin:25,
    marginTop:120,
    borderRadius:10,
    borderWidth:2,
    borderColor:'gray'
  },

  numero:{
    fontWeight:'bold',
    fontSize:40,
    marginTop:-134
  }
})

export default App


