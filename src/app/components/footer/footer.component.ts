import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  infoOpeningHours = { 
    image: "clock",
    imageSrc: "../../../assets/clock.png",
    firstLine: "footer.hours", 
    secondLine: "friday", 
    thirdLine: "15:00 - 21:00" 
  }

  infoPhone = { 
    image: "phone",
    imageSrc: "../../../assets/phone.png",
    firstLine: "footer.call", 
    secondLine: "+36 30 207 0712", 
    thirdLine: "" 
  }

  infoEmail = { 
    image: "email",
    imageSrc: "../../../assets/email.png",
    firstLine: "footer.write", 
    secondLine: "dentalhygiene.budapest@gmail.com", 
    thirdLine: "" 
  }

  constructor() { }

  ngOnInit() {
  }

}
