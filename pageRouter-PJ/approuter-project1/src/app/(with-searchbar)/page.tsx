import ClientComponent from "../component/client-component";
import styles from "./page.module.css";
import ServerComponent from "../component/server-component";

export default function Home() {
  return (
    <div className={styles.page}>
        index page test
        <ClientComponent>
          <ServerComponent/>
        </ClientComponent>
    </div>
  );
}
