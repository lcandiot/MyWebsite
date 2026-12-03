---
title: Software development
---

# YmirForge.jl - dimension- and backend-agnostic HPC simulations

***YmirForge.jl*** (Ymir for short) is my package for [***The Julia Programming Language***](https://julialang.org "https://julialang.org"), made for high-performance simulations of coupled heat transport, fluid flow and reactions in the Earth and planetary bodies. Write a model once, and the same code runs in 2D and 3D, on CPUs and on GPUs. Every problem shares one set of solvers, built on the accelerated pseudo-transient method.

Ymir is in early development. It already handles heat diffusion, mantle, hydrothermal and turbulent convection, shear zones forming by thermal softening, and reaction fronts, each checked against an exact solution or a published benchmark. Hydro-mechanical two-phase flow is the newest addition and still being tested. On GPUs, Ymir is so far tested only with the Metal backend for Apple chips; CUDA (NVIDIA) and AMD will follow soon. Ymir is not yet published, but a publication is planned for 2027.

You don't need a supercomputer to get started: every Ymir simulation below ran on the GPU of my MacBook.

## Reaction fronts: how serpentinite turns into talc

Silica-bearing fluid seeps into a 2 cm cube of serpentinite from below, and the rock starts to turn into talc. Thin veins are the fast lanes: talc fingers climb them, branch, join and reach the top after about 25 years, while the rock in between lags behind. The model follows the reaction-front theory of [Khakimova et al., 2026](https://doi.org/10.5194/egusphere-2026-4987 "Khakimova et al., 2026, EGUsphere preprint") and uses their thermodynamic table for serpentinite and talc.

Why care about a little talc? Because it is one of the weakest minerals known, and it forms where silica-rich fluids meet serpentinite along the plate boundary in subduction zones. Even a thin layer can change how a fault moves. In laboratory experiments on rocks from an ancient subduction zone in California, talc schist had a friction coefficient of only 0.1–0.2, compared with 0.5–0.6 for serpentinite. It also slid stably under all conditions tested, so earthquakes are unlikely to start in it ([Hirauchi et al., 2020](https://doi.org/10.1016/j.epsl.2019.115967 "Hirauchi et al., 2020, Earth and Planetary Science Letters")). Models like this one can show where such weak zones grow, and how fast.

<figure class="plot">
  <video src="/projects/software_dev/ymir_steatization_3d.mp4" autoplay muted loop playsinline controls aria-label="3D simulation: talc fingers climbing a network of veins in serpentinite"></video>
  <figcaption>
    <strong>Movie</strong> Talc formation in a veined serpentinite. Left: share of talc in the rock; right: silica in the pore fluid. Resolution: 96 × 96 × 96 cells. Run time: 13 minutes* (MacBook M1 Pro, 16-core GPU).
  </figcaption>
</figure>

## Hydrothermal convection: groundwater above a cooling pluton

An 800 °C granite pluton sits 2 km below the surface and cools over 250,000 years. Its heat sets the groundwater in the crust above in motion: hot plumes rise, cooler water sinks, and the heat flow at the surface traces the plumes below.

Cooling magma drives many geothermal fields in volcanic areas. How hot the water gets, and how much heat it carries upwards, depends strongly on the permeability of the surrounding rock, on the temperature at which that rock turns from brittle to ductile, and on the depth of the magma. [Scott et al., 2015](https://doi.org/10.1038/ncomms8837 "Scott et al., 2015, Nature Communications") showed this at ETH Zurich with 2D simulations in CSMP++ that include boiling and supercritical water. Their models reproduce the thermal conditions measured at Krafla in Iceland, where a well hit magma at 2.1 km depth and tapped a 450 °C reservoir just above it. My model is simpler, with liquid water only and a constant permeability in the crust, but it follows the convection in 3D.

<figure>
  <video src="/projects/software_dev/ymir_pluton.mp4" autoplay muted loop playsinline controls aria-label="3D simulation: a granite pluton cooling under a 10 by 10 by 5 km block of crust, with surface heat flow and a cooling curve"></video>
  <figcaption>
    <strong>Movie</strong> A cooling pluton under a 10 × 10 × 5 km block of crust. Bottom: surface heat flow (left) and the pluton's mean temperature over time (right). Resolution: 128 × 128 × 64 cells. Run time: 6 minutes* (MacBook M1 Pro, 16-core GPU).
  </figcaption>
</figure>

## Two-phase flow: porosity waves that carve their own channels

Rock can make way for a fluid. In this 2D hydro-mechanical simulation, a buoyant fluid rises through the pores of a rock that itself deforms viscously. Fluid pressure opens the pores, open pores let more fluid through, and the rock compacts again once the fluid has passed. Because the rock opens much more easily than it compacts, the rising porosity waves focus into narrow channels. The setup follows [Räss et al., 2019](https://doi.org/10.1093/gji/ggz239 "Räss et al., 2019, Geophysical Journal International").

The same physics works from the seafloor down to the mantle. In sedimentary basins, it can explain the chimneys and pipes through which fluids escape, and the pockmarks they leave on the seafloor where natural gas such as methane seeps out. Such pathways also matter for the safety of underground CO₂ storage ([Räss et al., 2018](https://doi.org/10.1038/s41598-018-29485-5 "Räss et al., 2018, Scientific Reports")). In the mantle, porosity waves are a possible way for melt to rise through ductile rock. [Bessat et al., 2022](https://doi.org/10.1029/2021GC009963 "Bessat et al., 2022, Geochemistry, Geophysics, Geosystems") study this with a model that couples the two-phase flow to heat transfer and to the chemical differentiation of melt and rock.

<figure class="plot portrait">
  <video src="/projects/software_dev/ymir_porosity_waves.mp4" autoplay muted loop playsinline controls aria-label="2D simulation: fluid-rich channels rising from an ellipse of high porosity, with the effective pressure beside it"></video>
  <figcaption>
    <strong>Movie</strong> Porosity waves turning into channels. Left: porosity relative to the background (log scale). Right: effective pressure, total minus fluid pressure. The rock opens where it is negative (brown) and compacts where it is positive (blue). The two colours use different scales, so that the weak negative pressure at the channel tips is visible. Resolution: 511 × 1023 cells. Run time: 2 hours 50 minutes* (MacBook M1 Pro, 16-core GPU).
  </figcaption>
</figure>

## Turbulent convection: how I verify Ymir

A simulation can look right and still be wrong. That is why I follow one principle with Ymir: verify in 1D or 2D first, against exact solutions or published results, and only then go to 3D. Because the same code runs in every dimension, the 3D simulations above use the same solvers that were tested in 1D and 2D.

Turbulent convection in 2D is a good example. Heat a box of fluid from below, cool it from above, and the fluid starts to turn over. If the heating is strong enough, the flow becomes turbulent: plumes tear off the hot and cold walls, swirl through the corners, and never repeat exactly.

Two turbulent simulations never match plume by plume, but their averages should. The test is therefore how much heat the flow carries on average, compared with conduction alone. This ratio is called the Nusselt number, and it grows with the Rayleigh number, which measures how strongly the fluid is driven. [Zhang et al., 2017](https://doi.org/10.1017/jfm.2017.19 "Zhang et al., 2017, Journal of Fluid Mechanics") published reference values for exactly this setup, computed with a different numerical method. Ymir matches them to within 0.3% at all three Rayleigh numbers I tested, from 10<sup>6</sup> to 10<sup>8</sup>. At the highest one, the flow carries about 25 times as much heat as conduction alone.

Why turbulence? Because the young rocky planets probably went through magma oceans, so hot and runny that they convected turbulently. How fast such an ocean solidified depends on how much heat the flow brought to the surface, and on how much of it the atmosphere let escape. With Rayleigh numbers of 10<sup>20</sup> to 10<sup>30</sup> ([Elkins-Tanton, 2012](https://doi.org/10.1146/annurev-earth-042711-105503 "Elkins-Tanton, 2012, Annual Review of Earth and Planetary Sciences")), real magma oceans are far too vigorous to simulate directly, so their heat transport has to be estimated with scaling laws from experiments and simpler simulations. Reproducing published heat transport is Ymir's first step in that direction. The next is to move to Prandtl numbers of 10 to 100, closer to those of liquid magma.

<div class="side-by-side">
<figure class="plot">
  <video src="/projects/software_dev/ymir_turbulent_convection.mp4" autoplay muted loop playsinline controls aria-label="2D simulation: turbulent convection in a square box, with hot plumes rising from the bottom and cold plumes sinking from the top"></video>
  <figcaption>
    <strong>Movie</strong> Temperature in turbulent convection at a Rayleigh number of 10<sup>8</sup>. The Prandtl number (viscosity over thermal diffusivity) is 0.7, as for air; liquid magma has higher values. The movie shows two parts of the same run: the start, up to <em>t</em>/<em>t</em><sub>f</sub> = 30, and the fully developed turbulence, from <em>t</em>/<em>t</em><sub>f</sub> = 200. The time unit <em>t</em><sub>f</sub> is the free-fall time, roughly the time a hot blob needs to cross the box without friction. Resolution: 384 × 384 cells. Run time: about 21 hours* for 800 free-fall times (MacBook M1 Pro, 16-core GPU).
  </figcaption>
</figure>
<figure class="plot">
  <img src="/projects/software_dev/ymir_turbulent_convection_nu.png" alt="Nusselt number against Rayleigh number: the three Ymir results lie on the reference values of Zhang et al. (2017)" />
  <figcaption>
    <strong>Figure</strong> Heat transport (Nusselt number) against the strength of the driving (Rayleigh number). The Ymir results (red circles) are averages over time after the start-up phase; the black squares are the reference values of Zhang et al. (2017).
  </figcaption>
</figure>
</div>

The same principle holds for the other problems Ymir solves. The table shows a selection of the 1D and 2D tests, each on the finest grid I ran.

| What is tested | Compared with | Agreement |
|---|---|---|
| Heat diffusion | Exact solution | Temperature within 0.006% of the peak |
| Hydrothermal convection | [Caltagirone, 1975](https://doi.org/10.1017/S0022112075003345 "Caltagirone, 1975, Journal of Fluid Mechanics") | Heat transport within 0.2% |
| Mantle convection | [Blankenbach et al., 1989](https://doi.org/10.1111/j.1365-246X.1989.tb05511.x "Blankenbach et al., 1989, Geophysical Journal International"), cases 1a–1c | Heat transport and mean flow speed within 0.5% |
| Convection with inertia | [De Vahl Davis and Jones, 1983](https://doi.org/10.1002/fld.1650030304 "De Vahl Davis and Jones, 1983, International Journal for Numerical Methods in Fluids") | Heat transport within 0.4% |
| Turbulent convection | [Zhang et al., 2017](https://doi.org/10.1017/jfm.2017.19 "Zhang et al., 2017, Journal of Fluid Mechanics") | Heat transport within 0.3% |
| Shear zone formed by thermal softening | [Duretz et al., 2019](https://doi.org/10.1093/gji/ggy434 "Duretz et al., 2019, Geophysical Journal International"), Fig. 4 | Temperature and peak strain rate match as closely as the figure can be read |
| Reaction front | Exact solution (Stefan problem) | Front position within 0.04% |
| Serpentinite turning into talc | [Khakimova et al., 2026](https://doi.org/10.5194/egusphere-2026-4987 "Khakimova et al., 2026, EGUsphere preprint"), corrected front law | Front position within 0.9% |

<p class="footnote">* Run times are estimates from single runs, not exact benchmarks. Time the computer spent asleep is not counted, and compilation may come on top.</p>

::: warning Details
**Tech:** Julia, KernelAbstractions.jl, Metal (Apple GPUs), accelerated pseudo-transient method, finite differences

**Context:** Computational geoscientist at Université de Lausanne
:::

# MDoodz - a 2D geodynamic modelling library

I first started working with the geodynamic modelling software [***MDoodz***](https://github.com/tduretz/MDOODZ7.0 "https://github.com/tduretz/MDOODZ7.0") during my PhD and still contribute to its development today.
*MDoodz* ([Duretz et al., 2025](https://doi.org/10.5281/zenodo.15181069 "Duretz et al., 2025, Zenodo")) is a library written in *C* for simulating geological processes across a wide range of scales — from the deformation of individual mineral grains to lithospheric-scale rifting, subduction, Archean tectonics, and mantle convection.

## Modelling the evolution of the lithosphere during the Alpine orogeny

An ocean opens, closes again, and a mountain range rises in its place. This is the flagship model of my PhD and the core of four peer-reviewed publications. It follows the Alpine story from beginning to end in a single model: a continent rifts apart and the Alpine Tethys opens, subduction initiates, a new convergent plate boundary forms, and crustal units are dragged deep into the subduction zone and exhumed again as (U)HP units. Each stage inherits its structure and temperature from the one before, so the margins that later collide are the ones the model itself created.

All of this happens on top of a convecting upper mantle, which controls how thick and how strong the plates are ([Candioti et al., 2020](https://doi.org/10.5194/se-11-2327-2020 "Candioti et al., 2020, Solid Earth"); [Candioti et al., 2021](https://doi.org/10.5194/se-12-1749-2021 "Candioti et al., 2021, Solid Earth")). That is the strength of *MDoodz*: it can simulate a whole range of tectonic processes, coupled to mantle convection, over almost 200 million years. You can read more about the results on the [Research page](/projects/geoscientific_research).

<figure class="plot">
  <video src="/projects/software_dev/mdoodz_alpine_cycle.mp4" autoplay muted loop playsinline controls aria-label="2D cross-section simulation of the European Alps forming, from ocean opening to subduction and exhumation"></video>
  <figcaption>
    <strong>Movie</strong> 2D thermo-mechanical <em>MDoodz</em> model of the Alpine cycle, from rifting to collision, over 195 million years. The inset enlarges the central part of the model; arrows show the flow.
  </figcaption>
</figure>

## Tensile plasticity: rocks that crack open

Rocks do not only slide along faults, they can also crack open. This happens where fluids or magma push against the surrounding rock, and it matters for volcanoes: a cooling magma body alone can fracture the rock around it, and such fractures may become pathways for magma, water and CO<sub>2</sub> ([Kiss et al., 2023](https://doi.org/10.1029/2022JB025341 "Kiss et al., 2023, Journal of Geophysical Research: Solid Earth")).

My latest contribution brings this behaviour to *MDoodz*. Following the approach of [Popov et al. (2025)](https://doi.org/10.5194/gmd-18-7035-2025 "Popov et al., 2025, Geoscientific Model Development"), rocks in the model can now fail in shear, in tension, or in a combination of both. I also added a first, basic routine for injecting dikes into the crust. The code, the tests and an example of a magma chamber in a stretching crust are in the [pull request on GitHub](https://github.com/tduretz/MDOODZ7.0/pull/159 "Combined mode-I/mode-II yield function, MDOODZ7.0 pull request 159"), merged in March 2026.

::: warning Details
**Tech:** C, Finite Difference, Julia and MATLAB for visualisation

**Context:** Lithospheric-scale geodynamic modelling | PhD at Université de Lausanne
:::

## References

<div class="references">

1. Bessat, A., Pilet, S., Podladchikov, Y. Y., and Schmalholz, S. M.: Melt migration and chemical differentiation by reactive porosity waves, Geochemistry, Geophysics, Geosystems, 23, e2021GC009963, https://doi.org/10.1029/2021GC009963, 2022.
2. Blankenbach, B., Busse, F., Christensen, U., Cserepes, L., Gunkel, D., Hansen, U., Harder, H., Jarvis, G., Koch, M., Marquart, G., Moore, D., Olson, P., Schmeling, H., and Schnaubelt, T.: A benchmark comparison for mantle convection codes, Geophysical Journal International, 98, 23–38, https://doi.org/10.1111/j.1365-246X.1989.tb05511.x, 1989.
3. Caltagirone, J. P.: Thermoconvective instabilities in a horizontal porous layer, Journal of Fluid Mechanics, 72, 269–287, https://doi.org/10.1017/S0022112075003345, 1975.
4. Candioti, L. G., Schmalholz, S. M., and Duretz, T.: Impact of upper mantle convection on lithosphere hyperextension and subsequent horizontally forced subduction initiation, Solid Earth, 11, 2327–2357, https://doi.org/10.5194/se-11-2327-2020, 2020.
5. Candioti, L. G., Duretz, T., Moulas, E., and Schmalholz, S. M.: Buoyancy versus shear forces in building orogenic wedges, Solid Earth, 12, 1749–1775, https://doi.org/10.5194/se-12-1749-2021, 2021.
6. De Vahl Davis, G. and Jones, I. P.: Natural convection in a square cavity: A comparison exercise, International Journal for Numerical Methods in Fluids, 3, 227–248, https://doi.org/10.1002/fld.1650030304, 1983.
7. Duretz, T., Kulakov, R., Candioti, L., Thielmann, M., Halter, W., and further contributors: MDOODZ7.0: Lithosphere deformation with anisotropy, version 1.1, Zenodo [software], https://doi.org/10.5281/zenodo.15181069, 2025.
8. Duretz, T., Räss, L., Podladchikov, Y. Y., and Schmalholz, S. M.: Resolving thermomechanical coupling in two and three dimensions: spontaneous strain localization owing to shear heating, Geophysical Journal International, 216, 365–379, https://doi.org/10.1093/gji/ggy434, 2019.
9. Elkins-Tanton, L. T.: Magma oceans in the inner solar system, Annual Review of Earth and Planetary Sciences, 40, 113–139, https://doi.org/10.1146/annurev-earth-042711-105503, 2012.
10. Hirauchi, K., Yamamoto, Y., den Hartog, S. A. M., and Niemeijer, A. R.: The role of metasomatic alteration on frictional properties of subduction thrusts: An example from a serpentinite body in the Franciscan Complex, California, Earth and Planetary Science Letters, 531, 115967, https://doi.org/10.1016/j.epsl.2019.115967, 2020.
11. Khakimova, L., Schmalholz, S. M., and Podladchikov, Y. Y.: A unified explicit formula for temperature-, pressure-, and composition-driven reaction-front propagation, EGUsphere [preprint], https://doi.org/10.5194/egusphere-2026-4987, 2026.
12. Kiss, D., Moulas, E., Kaus, B. J. P., and Spang, A.: Decompression and fracturing caused by magmatically induced thermal stresses, Journal of Geophysical Research: Solid Earth, 128, e2022JB025341, https://doi.org/10.1029/2022JB025341, 2023.
13. Popov, A. A., Berlie, N., and Kaus, B. J. P.: A dilatant visco-elasto-viscoplasticity model with globally continuous tensile cap: stable two-field mixed formulation, Geoscientific Model Development, 18, 7035–7058, https://doi.org/10.5194/gmd-18-7035-2025, 2025.
14. Räss, L., Simon, N. S. C., and Podladchikov, Y. Y.: Spontaneous formation of fluid escape pipes from subsurface reservoirs, Scientific Reports, 8, 11116, https://doi.org/10.1038/s41598-018-29485-5, 2018.
15. Räss, L., Duretz, T., and Podladchikov, Y. Y.: Resolving hydromechanical coupling in two and three dimensions: spontaneous channelling of porous fluids owing to decompaction weakening, Geophysical Journal International, 218, 1591–1616, https://doi.org/10.1093/gji/ggz239, 2019.
16. Scott, S., Driesner, T., and Weis, P.: Geologic controls on supercritical geothermal resources above magmatic intrusions, Nature Communications, 6, 7837, https://doi.org/10.1038/ncomms8837, 2015.
17. Zhang, Y., Zhou, Q., and Sun, C.: Statistics of kinetic and thermal energy dissipation rates in two-dimensional turbulent Rayleigh–Bénard convection, Journal of Fluid Mechanics, 814, 165–184, https://doi.org/10.1017/jfm.2017.19, 2017.

</div>

