import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Swal from "sweetalert2";

class Game {
    #username;
    #vida;
    #energia;
    #ki;
    #semillas;

    constructor(username) {
        this.#username = username;
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.#semillas = 3;
    }
    

    mostrar_stats() {
        console.log(`${this.#username} => Vida: ${this.#vida}, Energía: ${this.#energia}, Ki: ${this.#ki}, Semillas: ${this.#semillas}`);
    }

    decremento_vida() {
        this.#vida = this.#vida - 175 >= 0 ? this.#vida - 175 : 0;
    }

    decremento_vida_especial() {
        this.#vida = this.#vida - 300 >= 0 ? this.#vida - 300 : 0;
    }

    atk_basico(player) {
        if (player.getVida() <= 0) {
    Swal.fire({
        icon: "error",
        title: `${player.getNombre()} ha sido derrotado`,
        text: `${this.#username} ha ganado el combate`
    });

    // 👉 Agrega esto:
    registrarBatalla(this, player);
}

        if (!player) return;

        // Verificar energía y ki antes del ataque
        if (this.#energia < 150) {
            Swal.fire({
                icon: "warning",
                title: "Energía insuficiente",
                text: `${this.#username} no tiene suficiente energía para el ataque básico.`
            });
            return;
        }

        if (this.#ki < 200) {
            Swal.fire({
                icon: "warning",
                title: "Ki insuficiente",
                text: `${this.#username} no tiene suficiente ki para el ataque básico.`
            });
            return;
        }

        // Ejecutar ataque
        this.#energia = this.#energia - 150 >= 0 ? this.#energia - 150 : 0;
        this.#ki = this.#ki - 200 >= 0 ? this.#ki - 200 : 0;
        player.decremento_vida();

        // Si el enemigo muere
        if (player.getVida() <= 0) {
            Swal.fire({
                icon: "error",
                title: `${player.getNombre()} ha sido derrotado`,
                text: `${this.#username} ha ganado el combate`
            });
        }

        this.mostrar_stats();
    }

    atk_especial(player) {
        if (!player) return;
        if (player.getVida() <= 0) {
    Swal.fire({
        icon: "error",
        title: `${player.getNombre()} ha sido derrotado`,
        text: `${this.#username} ha ganado el combate.`
    });

    // 👉 Agrega esto:
    registrarBatalla(this, player);
}


        // Verificar energía y ki antes del ataque
        if (this.#energia < 300) {
            Swal.fire({
                icon: "warning",
                title: "Energía insuficiente",
                text: `${this.#username} no tiene suficiente energía para el ataque especial.`
            });
            return;
        }

        if (this.#ki < 500) {
            Swal.fire({
                icon: "warning",
                title: "Ki insuficiente",
                text: `${this.#username} no tiene suficiente ki para el ataque especial.`
            });
            return;
        }

        // Ejecutar ataque
        this.#energia = this.#energia - 300 >= 0 ? this.#energia - 300 : 0;
        this.#ki = this.#ki - 500 >= 0 ? this.#ki - 500 : 0;
        player.decremento_vida_especial();

        // Si el enemigo muere
        if (player.getVida() <= 0) {
            Swal.fire({
                icon: "error",
                title: `${player.getNombre()} ha sido derrotado`,
                text: `${this.#username} ha ganado el combate.` 
            });
        }

        this.mostrar_stats();
    }

    cargarKi() {
        this.#ki = this.#ki + 300 <= 1000 ? this.#ki + 300 : 1000;
        this.#energia = this.#energia + 200 <= 1000 ? this.#energia + 200 : 1000;
        this.mostrar_stats();
    }

    usarSemilla() {
        if (this.#semillas <= 0) {
            Swal.fire({
                icon: "warning",
                title: "Sin semillas del ermitaño",
                text: `${this.#username} ya no tiene más semillas.`
            });
            return;
        }

        this.#semillas--;

        this.#vida = Math.min(this.#vida + 1000, 1000);
        this.#energia = Math.min(this.#energia + 1000, 1000);
        this.#ki = Math.min(this.#ki + 1000, 1000);

        this.mostrar_stats();
    }

    getNombre() { return this.#username; }
    getVida() { return this.#vida; }
    getEnergia() { return this.#energia; }
    getKi() { return this.#ki; }
    getSemillas() { return this.#semillas; }

    reiniciarStats() {
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.#semillas = 3;
    }
}

export default Game;