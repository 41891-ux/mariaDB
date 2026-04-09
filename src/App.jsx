import { useState } from 'react'
import logoMARIA from'./assets/MARIA.png'
import { Database } from 'lucide-react';
import './App.css'

export default function App() {
  

  return (
    <>
      <main>
        <img src={logoMARIA} alt="logoMARIA" />
        <section>
          <div> <Database id='icone' /> </div>
        <p>O **MariaDB** é um sistema de gerenciamento de banco de dados relacional (SGBD) de código aberto, que nasceu de um movimento de preservação da liberdade tecnológica. Ele foi criado pelos desenvolvedores originais do MySQL após a aquisição deste pela Oracle, com o objetivo de garantir uma alternativa que permanecesse gratuita, comunitária e de alta performance. O nome, curiosamente, segue a tradição familiar do criador, sendo uma homenagem à sua filha, Maria.

Na prática, o MariaDB serve para armazenar, organizar e proteger grandes volumes de informações, garantindo que os dados de um sistema sejam acessados de forma rápida e segura. Por ser altamente escalável e eficiente, ele se tornou uma das escolhas preferidas para sustentar a infraestrutura de:

* **Plataformas Digitais:** Como sites, e-commerces e aplicações web de grande porte.
* **Sistemas Corporativos:** Em ambientes empresariais e acadêmicos que exigem rigorosa integridade de dados.
* **Aplicações Modernas:** Substituindo o MySQL em diversos servidores devido à sua compatibilidade direta e melhorias de desempenho.

O grande destaque do MariaDB reside na sua **compatibilidade total com o MySQL**, o que permite uma migração simples para quem busca uma solução mais aberta. Aliado a isso, sua comunidade ativa de desenvolvedores garante atualizações constantes em segurança e novas funcionalidades, consolidando-o como um pilar robusto e confiável para o desenvolvimento de software moderno.</p>
        
        </section>
        

        <a href="https://x.com/mariadb"> caso queira ver mais, acesse o link do X(twitter) da MARIA DB </a>
        <a href="https://mariadb.org/">caso queira ver mais, acesse o link do MARIA DB site</a>
      
      </main>
    </>
  )
}