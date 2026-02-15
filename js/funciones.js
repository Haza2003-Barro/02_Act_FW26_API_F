const inst = Vue.createApp({
    created(){
        this.cargarPersonajes();
    },
    data(){
        return{
            personajes:[],
            personajesFiltrados:[],
            seleccionarCategoria:'todos',
            personajeSeleccionado:{},
             ventanaI:false
        }
    },
   methods:{
    cargarPersonajes(){
        axios.get("https://dragonball-api.com/api/characters?limit=16").then(respuesta =>{
             this.personajes = respuesta.data.items;
             this.personajesFiltrados=this.personajes;
        });
    },
    filtrarPorCategoria(categoria){
        this.seleccionarCategoria=categoria;
        if(this.seleccionarCategoria=='todos'){
            this.personajesFiltrados=this.personajes;
        }
        else{
            this.personajesFiltrados=this.personajes.filter(personaje=>personaje.race.includes(categoria));
        }
    },

    verMas(personaje){
        this.personajeSeleccionado = personaje;
        this.ventanaI = true;
    }

   }    
});
const app = inst.mount("#contenedor")
