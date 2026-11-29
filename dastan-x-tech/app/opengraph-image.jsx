import { ImageResponse } from 'next/og';
 
export const runtime = 'edge';
export const alt = 'DASTAN X-TECH | Consultoría digital de alto nivel, diseño web y posicionamiento para pymes';
export const contentType = 'image/png';
export const size = { width: 1200, height: 630 };

// Mismo dibujo que public/logo.svg (monograma DX)
const LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 235 1470 565"><path fill="#F5F4EF" d="M60 255 640 255 647.4 255.1 654.6 255.4 661.6 256 668.4 256.7 674.9 257.7 681.3 258.8 687.5 260.2 693.5 261.7 699.3 263.4 704.9 265.3 710.3 267.4 715.5 269.7 720.5 272.1 725.3 274.7 730 277.5 734.4 280.4 738.7 283.4 742.8 286.6 746.8 290 750.5 293.5 754.1 297.1 757.5 300.9 760.7 304.7 763.8 308.8 766.6 312.9 769.4 317.1 771.9 321.4 774.3 325.9 776.5 330.4 778.6 335.1 780.5 339.8 782.2 344.6 783.8 349.5 785.2 354.5 786.5 359.6 787.7 364.7 788.6 369.9 789.5 375.1 790.2 380.4 790.7 385.8 791.1 391.2 791.3 396.6 791.5 402.1 791.4 407.7 791.3 413.2 791 418.8 790.6 424.4 790 430 788.9 440.6 787.6 451.3 786 461.9 784.2 472.5 782.1 483.1 779.7 493.6 777.1 504.1 774.3 514.6 771.2 525 767.8 535.3 764.2 545.5 760.4 555.6 756.3 565.6 752 575.6 747.4 585.3 742.6 595 737.5 604.5 732.3 613.9 726.7 623.1 721 632.1 715 640.9 708.8 649.6 702.3 658 695.6 666.2 688.7 674.3 681.6 682 674.2 689.6 666.6 696.9 658.8 703.9 650.8 710.7 642.5 717.1 634.1 723.3 625.4 729.2 616.5 734.8 607.4 740.1 598 745 588.5 749.6 578.8 753.8 568.8 757.7 558.6 761.2 548.3 764.4 537.7 767.1 526.9 769.5 515.9 771.5 504.7 773 493.4 774.1 481.8 774.8 470 775 130 775 240 462 405 462 320 690 470 690 478.1 689.9 486 689.5 493.9 689 501.6 688.2 509.3 687.1 516.8 685.9 524.2 684.4 531.5 682.7 538.6 680.8 545.7 678.7 552.6 676.4 559.4 673.9 566 671.2 572.5 668.3 578.9 665.2 585.2 661.9 591.3 658.4 597.3 654.7 603.1 650.8 608.8 646.7 614.3 642.5 619.7 638.1 624.9 633.5 630 628.8 634.9 623.8 639.7 618.7 644.3 613.5 648.7 608 653 602.5 657.1 596.7 661 590.9 664.8 584.8 668.4 578.6 671.8 572.3 675.1 565.8 678.1 559.2 681 552.5 683.7 545.6 686.2 538.6 688.5 531.4 690.6 524.2 692.6 516.8 694.3 509.3 695.9 501.6 697.2 493.9 698.3 486 699.3 478.1 700 470 700.3 465.4 700.5 460.8 700.6 456.4 700.6 452.1 700.6 447.9 700.4 443.8 700.2 439.8 699.9 436 699.5 432.2 699.1 428.5 698.5 424.9 697.9 421.5 697.2 418.1 696.3 414.9 695.4 411.7 694.4 408.7 693.4 405.7 692.2 402.9 690.9 400.1 689.5 397.5 688.1 394.9 686.5 392.5 684.9 390.1 683.1 387.9 681.3 385.7 679.3 383.7 677.3 381.7 675.1 379.8 672.9 378.1 670.6 376.4 668.1 374.8 665.6 373.3 662.9 371.9 660.1 370.6 657.3 369.4 654.3 368.3 651.2 367.3 648 366.4 644.7 365.5 641.3 364.8 637.8 364.1 634.2 363.6 630.4 363.1 626.6 362.7 622.6 362.4 618.5 362.2 614.3 362 610 362 180 362Z"/><path fill="#A855F7" d="M944.5 470.1 830 352 1020 352 1048.7 381.6ZM1094.8 625 1199 536.5 1440 785 1250 785ZM620 785 860 785 1490 250 1250 250Z"/></svg>';
const LOGO_DATA_URI = `data:image/svg+xml;base64,${btoa(LOGO_SVG)}`;

// Imagen al compartir el enlace (WhatsApp, LinkedIn…): mismo logo y mismo mensaje que el sitio
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#07050A',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          fontFamily: 'sans-serif',
          border: '2px solid #231D2E',
        }}
      >
        {/* Logo: el monograma DX + un solo nombre */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_DATA_URI} width={125} height={48} alt="" />
          <div style={{ fontSize: '32px', color: '#F5F4EF', fontWeight: 600, letterSpacing: '2px' }}>
            DASTAN X-TECH
          </div>
        </div>
        
        {/* Etiqueta y titular: los mismos de la portada (contenido/inicio.es.js) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ display: 'flex', fontSize: '19px', color: '#B7B3C7', letterSpacing: '1.5px' }}>
            CONSULTORÍA DIGITAL, TECNOLOGÍA DE ALTO NIVEL Y AUTOMATIZACIONES PARA NEGOCIOS PRIVADOS Y PYMES
          </div>
          <div style={{ display: 'flex', fontSize: '62px', color: '#F5F4EF', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-2px', maxWidth: '1040px' }}>
            Descubre, con pruebas, por qué tu negocio pierde clientes por internet.
          </div>
        </div>

        {/* Servicios */}
        <div style={{ display: 'flex', gap: '20px', fontSize: '27px', color: '#B7B3C7' }}>
          <div style={{ display: 'flex' }}>Diseño web</div>
          <div style={{ display: 'flex', color: '#2DD4BF' }}>·</div>
          <div style={{ display: 'flex' }}>Auditoría de negocio</div>
          <div style={{ display: 'flex', color: '#2DD4BF' }}>·</div>
          <div style={{ display: 'flex' }}>Automatización</div>
          <div style={{ display: 'flex', color: '#2DD4BF' }}>·</div>
          <div style={{ display: 'flex' }}>Posicionamiento AEO</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
