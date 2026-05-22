CREATE TABLE `clientes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`telefone` varchar(20) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `clientes_id` PRIMARY KEY(`id`),
	CONSTRAINT `clientes_telefone_unique` UNIQUE(`telefone`)
);
--> statement-breakpoint
CREATE TABLE `indicadores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`telefone` varchar(20) NOT NULL,
	`identificadorUnico` varchar(32) NOT NULL,
	`cardPdfUrl` text,
	`ativo` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `indicadores_id` PRIMARY KEY(`id`),
	CONSTRAINT `indicadores_identificadorUnico_unique` UNIQUE(`identificadorUnico`)
);
--> statement-breakpoint
CREATE TABLE `indicados` (
	`id` int AUTO_INCREMENT NOT NULL,
	`indicadorId` int NOT NULL,
	`nomeIndicado` varchar(255) NOT NULL,
	`telefoneIndicado` varchar(20) NOT NULL,
	`comentario` text,
	`status` enum('pendente','convertido') NOT NULL DEFAULT 'pendente',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `indicados_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `solicitacoes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`telefone` varchar(20) NOT NULL,
	`indicadorNome` varchar(255),
	`indicadorTelefone` varchar(20),
	`status` enum('pendente','elegivel','nao_elegivel','confirmado','cancelado') NOT NULL DEFAULT 'pendente',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `solicitacoes_id` PRIMARY KEY(`id`)
);
