import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Hero } from '../../components/hero/hero';
import { Services } from "../../components/services/services";
import { WhyUs } from '../../components/why-us/why-us';
import { Footer } from '../../components/footer/footer';
import { Process } from '../../components/process/process';
import { Testimonials } from '../../components/testimonials/testimonials';
import { AssessmentForm } from '../../components/assessment-form/assessment-form';

@Component({
  selector: 'app-home',
  imports: [Navbar, Hero, Services, WhyUs, Process, Testimonials, AssessmentForm, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
