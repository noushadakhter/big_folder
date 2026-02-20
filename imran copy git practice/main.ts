const magicians: string[] = ["Fawad", "Harry Potter", "Noushad", "Bilal"];

function show_magicians(magicians: string[]): void {
    magicians.forEach(magician => {
        console.log(magician);
    });
}

show_magicians(magicians);