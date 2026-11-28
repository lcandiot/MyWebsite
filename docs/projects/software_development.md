# Software development

On this page, I list the software projects I contribute to or develop myself. Most of them are developed in *C* or [***The Julia Programming Language***](https://julialang.org "https://julialang.org").

## YmirForge.jl - dimension- and backend-agnostic HPC simulations

***YmirForge.jl*** (Ymir for short) is my Julia package for high-performance simulations of coupled heat transport, fluid flow and reactions in the Earth. It is dimension and backend agnostic: the same code runs in 2D and 3D, on CPUs and on GPUs. Every problem shares one set of solvers, built on the accelerated pseudo-transient method. Ymir is not published yet. The 3D models below ran on the Apple Silicon GPU of my MacBook Pro.

Ymir is in early development. It already handles heat diffusion, mantle and hydrothermal convection, shear zones forming by thermal softening, and reaction fronts, and each problem is checked against an exact solution or a published benchmark.

The first movie follows a reaction front through rock. Silica-bearing fluid enters a 2 cm cube of serpentinite from below and turns it into talc. The fluid moves fastest along a network of thin veins, so talc fingers climb the veins, branch and join, and reach the top after about 25 years, while the rock in between reacts later. The model follows the reaction-front theory of [Khakimova et al., 2026](https://doi.org/10.5194/egusphere-2026-4987 "Khakimova et al., 2026, EGUsphere preprint") and uses their thermodynamic table for serpentinite and talc.

<figure class="plot">
  <video src="/projects/software_dev/ymir_steatization_3d.mp4" autoplay muted loop playsinline controls aria-label="3D simulation: talc fingers climbing a network of veins in serpentinite"></video>
  <figcaption>
    <strong>Movie</strong> Talc formation in a veined serpentinite. Left: share of talc in the rock; right: silica in the pore fluid.
  </figcaption>
</figure>

The second movie shows a hot granite pluton emplaced 2 km below the surface. As it cools over 250,000 years, it drives groundwater convection through the crust above it, and the heat flow at the surface follows the rising plumes.

<figure>
  <video src="/projects/software_dev/ymir_pluton.mp4" autoplay muted loop playsinline controls aria-label="3D simulation: a granite pluton cooling under a 10 by 10 by 5 km block of crust, with surface heat flow and a cooling curve"></video>
  <figcaption>
    <strong>Movie</strong> A cooling pluton under a 10 × 10 × 5 km block of crust. Bottom: surface heat flow (left) and the pluton's mean temperature over time (right).
  </figcaption>
</figure>

::: warning Details
**Tech:** Julia, KernelAbstractions.jl, Metal (Apple GPUs), accelerated pseudo-transient method, finite differences

**Context:** Computational geoscientist at Université de Lausanne
:::

## MDOODZ - a 2D geodynamic modelling library

I first started working with the geodynamic modeling software [***MDOODZ***](https://github.com/tduretz/MDOODZ7.0 "https://github.com/tduretz/MDOODZ7.0") during my PhD and still contribute to its development today.
*MDOODZ* is a C-library for simulating geological processes across a wide range of scales — from the deformation of individual mineral grains to lithospheric-scale rifting, subduction, Archean tectonics, and mantle convection.

The animation below shows one of my *MDOODZ* simulations: the evolution of the European Alps, from the opening of the Alpine Tethys ocean to subduction, burial and the exhumation of European continental crust. It is a cross-section through the mountain range, revealing its internal deformation and temperature. This simulation was the core of my PhD research and led to four peer-reviewed publications.

::: warning Details
**Tech:** C, Finite Difference, Julia and MATLAB for visualisation

**Context:** Lithospheric-scale geodynamic modelling | PhD at Université de Lausanne
:::

<figure class="plot">
  <video src="/projects/software_dev/mdoodz_alpine_cycle.mp4" autoplay muted loop playsinline controls aria-label="2D cross-section simulation of the European Alps forming, from ocean opening to subduction and exhumation"></video>
  <figcaption>
    <strong>Movie</strong> 2D thermo-mechanical <em>MDOODZ</em> model of the Alpine cycle, from rifting to collision.
  </figcaption>
</figure>

## References

<div class="references">

1. Khakimova, L., Schmalholz, S. M., and Podladchikov, Y. Y.: A unified explicit formula for temperature-, pressure-, and composition-driven reaction-front propagation, EGUsphere [preprint], https://doi.org/10.5194/egusphere-2026-4987, 2026.

</div>

